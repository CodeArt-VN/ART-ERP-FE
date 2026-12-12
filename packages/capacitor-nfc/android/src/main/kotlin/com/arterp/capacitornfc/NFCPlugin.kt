package com.arterp.capacitornfc

import android.app.ActivityOptions
import android.app.PendingIntent
import android.content.Intent
import android.content.IntentFilter
import android.nfc.NdefMessage
import android.nfc.NdefRecord
import android.nfc.NfcAdapter
import android.nfc.NfcAdapter.ACTION_NDEF_DISCOVERED
import android.nfc.NfcAdapter.ACTION_TAG_DISCOVERED
import android.nfc.NfcAdapter.ACTION_TECH_DISCOVERED
import android.nfc.NfcAdapter.EXTRA_NDEF_MESSAGES
import android.nfc.NfcAdapter.getDefaultAdapter
import android.nfc.Tag
import android.nfc.tech.IsoDep
import android.nfc.tech.MifareClassic
import android.nfc.tech.MifareUltralight
import android.nfc.tech.Ndef
import android.nfc.tech.NdefFormatable
import android.nfc.tech.NfcA
import android.nfc.tech.NfcB
import android.nfc.tech.NfcBarcode
import android.nfc.tech.NfcF
import android.nfc.tech.NfcV
import android.os.Build
import android.os.Bundle
import android.util.Log
import com.getcapacitor.JSArray
import com.getcapacitor.JSObject
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin
import org.json.JSONObject
import java.io.IOException
import java.io.UnsupportedEncodingException
import java.nio.charset.Charset
import java.util.Base64

@CapacitorPlugin(name = "NFC")
class NFCPlugin : Plugin() {
    private var writeMode = false
    private var recordsBuffer: JSArray? = null

    // Each inner array is an AND group; separate groups OR together.
    // One tech per group so any of these technologies matches ACTION_TECH_DISCOVERED.
    private val techListsArray = arrayOf(
        arrayOf(Ndef::class.java.name),
        arrayOf(NdefFormatable::class.java.name),
        arrayOf(IsoDep::class.java.name),
        arrayOf(MifareClassic::class.java.name),
        arrayOf(MifareUltralight::class.java.name),
        arrayOf(NfcBarcode::class.java.name),
        arrayOf(NfcA::class.java.name),
        arrayOf(NfcB::class.java.name),
        arrayOf(NfcF::class.java.name),
        arrayOf(NfcV::class.java.name),
    )

    public override fun handleOnNewIntent(intent: Intent?) {
        super.handleOnNewIntent(intent)

        if (intent == null || intent.action.isNullOrBlank()) {
            return
        }

        if (writeMode) {
            Log.d("NFC", "WRITE MODE START")
            handleWriteTag(intent)
            writeMode = false
            recordsBuffer = null
        } else if (
            ACTION_NDEF_DISCOVERED == intent.action ||
            ACTION_TAG_DISCOVERED == intent.action ||
            ACTION_TECH_DISCOVERED == intent.action
        ) {
            Log.d("NFC", "READ MODE START")
            handleReadTag(intent)
        }
    }

    @PluginMethod
    fun isSupported(call: PluginCall) {
        val adapter = NfcAdapter.getDefaultAdapter(this.activity)
        val ret = JSObject()
        ret.put("supported", adapter != null)
        call.resolve(ret)
    }

    @PluginMethod
    fun cancelWriteAndroid(call: PluginCall) {
        this.writeMode = false
        call.resolve()
    }

    @PluginMethod
    fun startScan(call: PluginCall) {
        // Android uses foreground dispatch in onResume; startScan is a no-op for API parity.
        call.resolve()
    }

    @PluginMethod
    fun cancelScan(call: PluginCall) {
        // No dedicated Android scan session to cancel.
        call.resolve()
    }

    @PluginMethod
    fun writeNDEF(call: PluginCall) {
        writeMode = true
        recordsBuffer = call.getArray("records")
        call.resolve()
    }

    @PluginMethod
    fun getStatus(call: PluginCall) {
        val adapter = NfcAdapter.getDefaultAdapter(this.activity)
        val ret = JSObject()
        val status = when {
            adapter == null -> "NOT_SUPPORTED"
            adapter.isEnabled -> "ENABLED"
            else -> "DISABLED"
        }
        ret.put("status", status)
        call.resolve(ret)
    }

    override fun handleOnPause() {
        super.handleOnPause()
        getDefaultAdapter(this.activity)?.disableForegroundDispatch(this.activity)
    }

    override fun handleOnResume() {
        super.handleOnResume()
        if (getDefaultAdapter(this.activity) == null) return

        val intent = Intent(context, this.activity.javaClass).apply {
            addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP)
        }

        val pendingIntentFlags = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            PendingIntent.FLAG_MUTABLE
        } else {
            PendingIntent.FLAG_UPDATE_CURRENT
        }

        var activityOptionsBundle: Bundle? = null
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.UPSIDE_DOWN_CAKE) {
            activityOptionsBundle = ActivityOptions.makeBasic().apply {
                setPendingIntentCreatorBackgroundActivityStartMode(
                    ActivityOptions.MODE_BACKGROUND_ACTIVITY_START_ALLOWED,
                )
            }.toBundle()
        }

        val pendingIntent = PendingIntent.getActivity(
            this.activity,
            0,
            intent,
            pendingIntentFlags,
            activityOptionsBundle,
        )

        val intentFilter: Array<IntentFilter> = arrayOf(
            IntentFilter(ACTION_NDEF_DISCOVERED).apply {
                try {
                    // Accept any MIME NDEF payload (not only text/plain).
                    addDataType("*/*")
                } catch (e: IntentFilter.MalformedMimeTypeException) {
                    throw RuntimeException("failed", e)
                }
            },
            IntentFilter(ACTION_TECH_DISCOVERED),
            IntentFilter(ACTION_TAG_DISCOVERED),
        )

        getDefaultAdapter(this.activity).enableForegroundDispatch(
            this.activity,
            pendingIntent,
            intentFilter,
            techListsArray,
        )
    }

    private fun handleWriteTag(intent: Intent) {
        val records = recordsBuffer?.toList<JSONObject>()
        val tag = getTagFromIntent(intent)
        val tagInfo = tag?.let { extractTagInfo(it) }

        if (records == null) {
            notifyListeners("nfcError", JSObject().put("error", "Failed to write NFC tag"))
            return
        }

        if (tag == null) {
            notifyListeners(
                "nfcError",
                JSObject().put("error", "Failed to resolve NFC tag from the write session."),
            )
            return
        }

        try {
            val ndefRecords = mutableListOf<NdefRecord>()
            for (record in records) {
                val payload = record.getJSONArray("payload")
                val type: String? = record.getString("type")

                if (payload.length() == 0 || type == null) {
                    notifyListeners(
                        "nfcError",
                        JSObject().put("error", "Invalid record: payload or type is missing."),
                    )
                    return
                }

                val payloadBytes = ByteArray(payload.length())
                for (i in 0 until payload.length()) {
                    payloadBytes[i] = payload.getInt(i).toByte()
                }

                val (tnf, typeBytes) = when {
                    type == "T" || type == "U" -> Pair(
                        NdefRecord.TNF_WELL_KNOWN,
                        type.toByteArray(Charsets.UTF_8),
                    )
                    type.contains("/") -> Pair(
                        NdefRecord.TNF_MIME_MEDIA,
                        type.toByteArray(Charsets.US_ASCII),
                    )
                    else -> Pair(
                        NdefRecord.TNF_EXTERNAL_TYPE,
                        type.toByteArray(Charsets.UTF_8),
                    )
                }

                val ndefRecord = if (tnf == NdefRecord.TNF_MIME_MEDIA) {
                    try {
                        NdefRecord.createMime(type, payloadBytes)
                    } catch (e: IllegalArgumentException) {
                        notifyListeners(
                            "nfcError",
                            JSObject().put("error", "Invalid MIME type for record"),
                        )
                        return
                    }
                } else {
                    NdefRecord(tnf, typeBytes, ByteArray(0), payloadBytes)
                }
                ndefRecords.add(ndefRecord)
            }

            val ndefMessage = NdefMessage(ndefRecords.toTypedArray())
            var ndef = Ndef.get(tag)

            if (ndef == null) {
                val formatable = NdefFormatable.get(tag)
                if (formatable != null) {
                    try {
                        formatable.connect()
                        val mimeRecord = NdefRecord.createMime(
                            "text/plain",
                            "INIT".toByteArray(Charset.forName("US-ASCII")),
                        )
                        formatable.format(NdefMessage(mimeRecord))
                    } catch (e: Exception) {
                        Log.e("NFC", "Error formatting NDEF tag: ${e.message}")
                        notifyListeners(
                            "nfcError",
                            JSObject().put("error", "Failed to format NFC tag: ${e.message}"),
                        )
                        return
                    } finally {
                        try {
                            formatable.close()
                        } catch (_: IOException) {
                        }
                    }
                    ndef = Ndef.get(formatable.tag)
                } else {
                    notifyListeners(
                        "nfcError",
                        JSObject().put("error", "Tag does not support NDEF writing."),
                    )
                    return
                }
            }

            if (ndef == null) {
                notifyListeners(
                    "nfcError",
                    JSObject().put("error", "Tag does not support NDEF writing."),
                )
                return
            }

            ndef.use {
                ndef.connect()
                if (!ndef.isWritable) {
                    notifyListeners(
                        "nfcError",
                        JSObject().put("error", "NFC tag is not writable"),
                    )
                    return
                }
                if (ndef.maxSize < ndefMessage.toByteArray().size) {
                    notifyListeners(
                        "nfcError",
                        JSObject().put(
                            "error",
                            "Message too large for this NFC Tag (max ${ndef.maxSize} bytes).",
                        ),
                    )
                    return
                }
                ndef.writeNdefMessage(ndefMessage)
                Log.d("NFC", "NDEF message successfully written to tag.")
            }

            val response = JSObject().put("success", true)
            if (tagInfo != null) {
                response.put("tagInfo", tagInfo)
            }
            notifyListeners("nfcWriteSuccess", response)
        } catch (e: UnsupportedEncodingException) {
            Log.e("NFC", "Encoding error during NDEF record creation: ${e.message}")
            notifyListeners("nfcError", JSObject().put("error", "Encoding error: ${e.message}"))
        } catch (e: IOException) {
            Log.e("NFC", "I/O error during NFC write: ${e.message}")
            notifyListeners("nfcError", JSObject().put("error", "NFC I/O error: ${e.message}"))
        } catch (e: Exception) {
            Log.e("NFC", "Error writing NDEF message: ${e.message}", e)
            notifyListeners(
                "nfcError",
                JSObject().put("error", "Failed to write NDEF message: ${e.message}"),
            )
        }
    }

    private fun handleReadTag(intent: Intent) {
        val jsResponse = JSObject()
        val ndefMessages = JSArray()

        val tag: Tag? = getTagFromIntent(intent)
        val tagInfo = tag?.let { extractTagInfo(it) }
        val receivedMessages = getNdefMessagesFromIntent(intent)

        if (receivedMessages != null && receivedMessages.isNotEmpty()) {
            for (message in receivedMessages) {
                ndefMessages.put(ndefMessageToJS(message))
            }
        } else if (tag != null) {
            var added = false
            val ndef = Ndef.get(tag)
            if (ndef != null) {
                try {
                    ndef.connect()
                    val message: NdefMessage? = ndef.cachedNdefMessage ?: try {
                        ndef.ndefMessage
                    } catch (_: Exception) {
                        null
                    }
                    if (message != null) {
                        ndefMessages.put(ndefMessageToJS(message))
                        added = true
                    }
                } catch (e: Exception) {
                    Log.w("NFC", "Failed to read NDEF message from TECH/TAG intent: ${e.message}")
                } finally {
                    try {
                        ndef.close()
                    } catch (_: Exception) {
                    }
                }
            }

            if (!added) {
                val tagId = intent.getByteArrayExtra(NfcAdapter.EXTRA_ID) ?: tag.id
                val result = if (tagId != null) byteArrayToHexString(tagId) else ""
                val rec = JSObject()
                rec.put("type", "ID")
                rec.put("payload", Base64.getEncoder().encodeToString(result.toByteArray()))
                val msg = JSObject().apply {
                    put("records", JSArray().apply { put(rec) })
                }
                ndefMessages.put(msg)
            }
        }

        jsResponse.put("messages", ndefMessages)
        if (tagInfo != null) {
            jsResponse.put("tagInfo", tagInfo)
        }
        this.notifyListeners("nfcTag", jsResponse)
    }

    private fun extractTagInfo(tag: Tag): JSObject {
        val tagInfo = JSObject()
        tagInfo.put("uid", byteArrayToHexString(tag.id))

        val techTypes = JSArray()
        for (tech in tag.techList) {
            techTypes.put(tech)
        }
        tagInfo.put("techTypes", techTypes)

        val ndef = Ndef.get(tag)
        if (ndef != null) {
            try {
                ndef.connect()
                tagInfo.put("maxSize", ndef.maxSize)
                tagInfo.put("isWritable", ndef.isWritable)
                tagInfo.put("type", ndef.type)
            } catch (e: Exception) {
                Log.w("NFC", "Failed to read NDEF tag info: ${e.message}")
            } finally {
                try {
                    ndef.close()
                } catch (_: Exception) {
                }
            }
        }

        return tagInfo
    }

    private fun ndefMessageToJS(message: NdefMessage): JSObject {
        val ndefRecords = JSArray()
        for (record in message.records) {
            val rec = JSObject()
            rec.put("type", String(record.type, Charsets.UTF_8))
            rec.put("payload", Base64.getEncoder().encodeToString(record.payload))
            ndefRecords.put(rec)
        }
        return JSObject().apply { put("records", ndefRecords) }
    }

    private fun getTagFromIntent(intent: Intent): Tag? {
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            intent.getParcelableExtra(NfcAdapter.EXTRA_TAG, Tag::class.java)
        } else {
            @Suppress("DEPRECATION")
            intent.getParcelableExtra(NfcAdapter.EXTRA_TAG)
        }
    }

    private fun getNdefMessagesFromIntent(intent: Intent): Array<NdefMessage>? {
        val raw = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            intent.getParcelableArrayExtra(EXTRA_NDEF_MESSAGES, NdefMessage::class.java)
        } else {
            @Suppress("DEPRECATION")
            intent.getParcelableArrayExtra(EXTRA_NDEF_MESSAGES)
        } ?: return null
        return raw.mapNotNull { it as? NdefMessage }.toTypedArray()
    }

    private fun byteArrayToHexString(inarray: ByteArray): String {
        val hex = arrayOf("0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "B", "C", "D", "E", "F")
        var out = ""
        for (j in inarray.indices) {
            val value = inarray[j].toInt() and 0xff
            out += hex[(value shr 4) and 0x0f]
            out += hex[value and 0x0f]
        }
        return out
    }
}
