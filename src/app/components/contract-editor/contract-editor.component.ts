import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, EventEmitter, Input, OnChanges, OnDestroy, Output, SimpleChanges } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import { ModalController } from '@ionic/angular/lazy';
import { EnvService } from 'src/app/services/core/env.service';
import {
	ContractEditorVariable,
	contractEditorInsertText,
	contractEditorVariableMatches,
	contractEditorVariablesInHtml,
	normalizeContractEditorVariables,
	readDocxDocumentXml,
} from './contract-editor.util';

@Component({
	selector: 'app-contract-editor',
	templateUrl: './contract-editor.component.html',
	styleUrls: ['./contract-editor.component.scss'],
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false,
})
export class ContractEditorComponent implements AfterViewInit, OnChanges, OnDestroy {
	@Input() content = '';
	/** Variables supplied by the parent. Each item needs code, name and order. */
	@Input() variables: ContractEditorVariable[] = [];
	@Input() title = 'Compose template';
	@Input() placeholder = 'Enter template content...';
	/** When true, the editor draws its own Close and Save. Embedded hosts keep their own footer. */
	@Input() showChrome = true;
	/** Import belongs to template compose. Clause compose hides it. */
	@Input() showImport = true;

	@Output() contentChange = new EventEmitter<string>();
	@Output() saved = new EventEmitter<string>();
	@Output() closed = new EventEmitter<void>();

	formGroup;
	insertForm;
	variableOptions: ContractEditorVariable[] = [];
	pickerOpen = false;
	private quill: any = null;
	private savedRange: { index: number; length: number } | null = null;
	private bindTimer: any = null;
	readonly hostId = 'contract-editor-' + Math.random().toString(36).slice(2);

	constructor(
		private formBuilder: FormBuilder,
		private translate: TranslateService,
		private env: EnvService,
		private modalController: ModalController,
		private cdr: ChangeDetectorRef,
		private host: ElementRef<HTMLElement>
	) {
		this.formGroup = formBuilder.group({ Content: [''] });
		this.insertForm = formBuilder.group({ VariableSearch: [''] });
	}

	ngOnChanges(changes: SimpleChanges) {
		if (changes['content']) {
			this.formGroup.patchValue({ Content: this.content || '' }, { emitEvent: false });
			this.applyHtmlToQuill(this.content || '');
		}
		if (changes['variables']) {
			this.variableOptions = normalizeContractEditorVariables(this.variables);
		}
	}

	ngAfterViewInit() {
		this.formGroup.patchValue({ Content: this.content || '' }, { emitEvent: false });
		this.variableOptions = normalizeContractEditorVariables(this.variables);
		this.bindQuill();
	}

	ngOnDestroy() {
		if (this.bindTimer) clearTimeout(this.bindTimer);
	}

	get editorPlaceholder(): string {
		return this.translate.instant(this.placeholder || 'Enter template content...');
	}

	onEditorChange(value: string) {
		const html = value ?? '';
		this.formGroup.get('Content')?.setValue(html, { emitEvent: false });
		this.content = html;
		this.contentChange.emit(html);
	}

	get pickerGroups(): { name: string; items: ContractEditorVariable[] }[] {
		const term = String(this.insertForm.get('VariableSearch')?.value || '');
		const groups: { name: string; items: ContractEditorVariable[] }[] = [];
		for (const item of this.variableOptions) {
			if (!contractEditorVariableMatches(term, item)) continue;
			const name = item.group || '';
			const found = groups.find((group) => group.name === name);
			if (found) found.items.push(item);
			else groups.push({ name, items: [item] });
		}
		return groups;
	}

	togglePicker() {
		this.pickerOpen = !this.pickerOpen;
	}

	pickVariable(item: ContractEditorVariable) {
		this.insertVariable(item);
		this.pickerOpen = false;
		this.insertForm.patchValue({ VariableSearch: '' }, { emitEvent: false });
	}

	async onWordFile(event: Event) {
		const input = event.target as HTMLInputElement;
		const file = input.files?.[0];
		input.value = '';
		if (!file) return;
		try {
			const xml = await readDocxDocumentXml(file);
			const html = this.htmlFromFormattedWordXml(xml);
			if (!html) {
				this.env.showMessage('Cannot read Word file', 'warning');
				return;
			}
			if (!this.insertHtmlAtCaret(html)) {
				this.env.showMessage('Cannot read Word file', 'warning');
				return;
			}
			const found = contractEditorVariablesInHtml(html);
			if (found.length) this.env.showMessage(found.join(' '), 'success');
			this.cdr.detectChanges();
		} catch (err: any) {
			this.env.showMessage(err?.message || 'Cannot read Word file', 'danger');
		}
	}

	async save() {
		const html = this.currentHtml();
		this.saved.emit(html);
		if (this.showChrome) {
			try {
				await this.modalController.dismiss({ content: html }, 'saved');
			} catch {
				/* Host page may embed the editor without a modal. */
			}
		}
	}

	async close() {
		this.closed.emit();
		if (this.showChrome) {
			try {
				await this.modalController.dismiss(null, 'cancel');
			} catch {
				/* Host page may embed the editor without a modal. */
			}
		}
	}

	currentHtml(): string {
		const quill = this.quill || this.findQuill();
		if (quill?.root?.innerHTML) return quill.root.innerHTML;
		return this.formGroup.get('Content')?.value || this.content || '';
	}

	private bindQuill() {
		const quill = this.findQuill();
		if (!quill) {
			this.bindTimer = setTimeout(() => this.bindQuill(), 200);
			return;
		}
		if (this.quill === quill) return;
		this.quill = quill;
		this.registerQuillClassFormats();
		if (this.content) quill.root.innerHTML = this.content;
		quill.on('selection-change', (range: any) => {
			if (range) this.savedRange = range;
		});
		this.attachToolbarActions();
	}

	openWordFile() {
		const input = this.host.nativeElement.querySelector('input[type="file"]') as HTMLInputElement | null;
		input?.click();
	}

	/** Insert and Import sit in the Quill toolbar, beside the format buttons. */
	private attachToolbarActions() {
		const toolbar = this.host.nativeElement.querySelector('.ql-toolbar');
		const source = this.host.nativeElement.querySelector('.contract-editor-toolbar-source');
		if (!toolbar || !source || toolbar.querySelector('.ql-contract-insert')) return;
		const group = document.createElement('span');
		group.className = 'ql-formats contract-editor-toolbar-actions';
		const insert = source.querySelector('.ql-contract-insert');
		const importButton = source.querySelector('.ql-contract-import');
		if (insert) group.appendChild(insert);
		if (importButton) group.appendChild(importButton);
		toolbar.appendChild(group);
		this.cdr.detectChanges();
	}

	private findQuill(): any {
		const QuillRef = (window as any).Quill;
		const nodes = this.host.nativeElement.querySelectorAll('[id^="quillEditor"], .ql-container');
		for (const node of Array.from(nodes)) {
			const found = QuillRef?.find?.(node);
			if (found) return found;
		}
		return null;
	}

	/** Turn WordprocessingML into HTML that keeps bold, italic, size, align and lists. */
	private htmlFromFormattedWordXml(xml: string): string {
		const doc = new DOMParser().parseFromString(String(xml || ''), 'application/xml');
		if (doc.getElementsByTagName('parsererror').length) return '';
		const paragraphs = Array.from(doc.getElementsByTagName('w:p'));
		const parts: string[] = [];
		let listTag = '';
		let listItems: string[] = [];
		const flushList = () => {
			if (!listItems.length) return;
			parts.push('<' + listTag + '>' + listItems.join('') + '</' + listTag + '>');
			listItems = [];
			listTag = '';
		};
		for (const paragraph of paragraphs) {
			const inner = this.wordParagraphHtml(paragraph);
			if (!inner) continue;
			const list = this.wordListTag(paragraph);
			if (list) {
				if (listTag && listTag !== list) flushList();
				listTag = list;
				listItems.push('<li>' + inner + '</li>');
				continue;
			}
			flushList();
			parts.push('<p' + this.wordParagraphAttrs(paragraph) + '>' + inner + '</p>');
		}
		flushList();
		return parts.join('');
	}

	private wordParagraphHtml(paragraph: Element): string {
		const runs = Array.from(paragraph.getElementsByTagName('w:r'));
		return runs.map((run) => this.wordRunHtml(run)).join('');
	}

	private wordRunHtml(run: Element): string {
		let text = '';
		for (const child of Array.from(run.childNodes)) {
			const node = child as Element;
			if (node.nodeType !== 1) continue;
			if (node.tagName === 'w:t') text += this.escapeHtml(node.textContent || '');
			if (node.tagName === 'w:tab') text += ' ';
			if (node.tagName === 'w:br') text += '<br>';
		}
		if (!text) return '';
		const props = run.getElementsByTagName('w:rPr')[0];
		if (this.wordFlagOn(props, 'w:u')) text = '<u>' + text + '</u>';
		if (this.wordFlagOn(props, 'w:i')) text = '<em>' + text + '</em>';
		if (this.wordFlagOn(props, 'w:b')) text = '<strong>' + text + '</strong>';
		const size = props?.getElementsByTagName('w:sz')[0]?.getAttribute('w:val') || props?.getElementsByTagName('w:szCs')[0]?.getAttribute('w:val');
		const halfPoints = Number(size);
		if (Number.isFinite(halfPoints) && halfPoints > 0) {
			const sizeClass = this.quillSizeClass(halfPoints);
			if (sizeClass) text = '<span class="' + sizeClass + '">' + text + '</span>';
		}
		return text;
	}

	private wordParagraphAttrs(paragraph: Element): string {
		const align = this.wordAlign(paragraph);
		if (!align || align === 'left') return '';
		return ' class="ql-align-' + align + '"';
	}

	private wordAlign(paragraph: Element): string {
		const props = paragraph.getElementsByTagName('w:pPr')[0];
		const value = (props?.getElementsByTagName('w:jc')[0]?.getAttribute('w:val') || '').toLowerCase();
		if (value === 'center') return 'center';
		if (value === 'right' || value === 'end') return 'right';
		if (value === 'both' || value === 'distribute' || value === 'justify') return 'justify';
		if (value === 'left' || value === 'start') return 'left';
		return '';
	}

	private wordListTag(paragraph: Element): string {
		const props = paragraph.getElementsByTagName('w:pPr')[0];
		if (!props?.getElementsByTagName('w:numPr')[0]) return '';
		const style = (props.getElementsByTagName('w:pStyle')[0]?.getAttribute('w:val') || '').toLowerCase();
		if (style.includes('number') || style.includes('decimal') || style.includes('ordered')) return 'ol';
		return 'ul';
	}

	private wordFlagOn(props: Element | undefined, tag: string): boolean {
		const node = props?.getElementsByTagName(tag)[0];
		if (!node) return false;
		const value = (node.getAttribute('w:val') || '').toLowerCase();
		return value !== '0' && value !== 'false' && value !== 'off';
	}

	private quillSizeClass(halfPoints: number): string {
		const points = halfPoints / 2;
		if (points >= 18) return 'ql-size-huge';
		if (points >= 14) return 'ql-size-large';
		if (points <= 9) return 'ql-size-small';
		return '';
	}

	/** Snow keeps size and align as classes. Register those attributors if Quill has not. */
	private registerQuillClassFormats() {
		const QuillRef = (window as any).Quill;
		if (!QuillRef?.import || !QuillRef?.register) return;
		const size = QuillRef.import('formats/size');
		const align = QuillRef.import('formats/align');
		const SizeClass = QuillRef.import('attributors/class/size');
		const AlignClass = QuillRef.import('attributors/class/align');
		if (SizeClass && size !== SizeClass) QuillRef.register(SizeClass, true);
		if (AlignClass && align !== AlignClass) QuillRef.register(AlignClass, true);
	}

	private escapeHtml(value: string): string {
		return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
	}

	/** Paste imported Word HTML at the caret. Existing editor content stays. */
	private insertHtmlAtCaret(html: string): boolean {
		const quill = this.quill || this.findQuill();
		if (!quill?.clipboard?.dangerouslyPasteHTML) return false;
		this.registerQuillClassFormats();
		const range = this.savedRange || quill.getSelection(true);
		const end = Math.max(0, quill.getLength() - 1);
		const index = range && Number.isFinite(range.index) ? range.index : end;
		quill.clipboard.dangerouslyPasteHTML(index, html, 'user');
		const next = quill.getSelection(true);
		this.savedRange = next ? { index: next.index, length: next.length } : { index: Math.max(0, quill.getLength() - 1), length: 0 };
		this.onEditorChange(quill.root.innerHTML);
		return true;
	}

	private insertVariable(item: ContractEditorVariable) {
		const quill = this.quill || this.findQuill();
		if (!quill) return;
		const range = this.savedRange || quill.getSelection(true);
		const index = range ? range.index : quill.getLength();
		const text = contractEditorInsertText(item);
		if (!text) return;
		quill.insertText(index, text, 'user');
		quill.setSelection(index + text.length, 0);
		this.savedRange = { index: index + text.length, length: 0 };
		this.onEditorChange(quill.root.innerHTML);
	}

	private applyHtmlToQuill(html: string) {
		const quill = this.quill || this.findQuill();
		if (quill && html != null && quill.root.innerHTML !== html) quill.root.innerHTML = html;
	}
}
