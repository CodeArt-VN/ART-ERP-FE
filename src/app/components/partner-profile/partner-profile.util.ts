export type PartnerProfileTabCode = 'info' | 'activity' | 'notes' | 'deals' | 'docs';

export interface PartnerInfoRow {
	key: string;
	label: string;
	icon: string;
	value: string;
}

export interface PartnerProfileTab {
	code: PartnerProfileTabCode;
	label: string;
}

export interface PartnerProfileExtraAction {
	code: string;
	label: string;
	icon?: string;
	danger?: boolean;
}

export interface PartnerRelatedBundle {
	activities: any[];
	notes: any[];
	deals: any[];
	docs: any[];
}

const NOTE_MARKERS = ['note', 'notes', 'memo'];

/** True when an activity should appear under the Notes tab. */
export function isNoteActivity(activity: any): boolean {
	if (!activity) return false;
	const taskType = String(activity.TaskType || '').toLowerCase();
	const documentType = String(activity.DocumentType || '').toLowerCase();
	const code = String(activity.Code || '').toLowerCase();
	const name = String(activity.Name || '').toLowerCase();
	return NOTE_MARKERS.some((m) => taskType === m || documentType === m || code === m || name === m);
}

function truthyText(value: any): string | null {
	if (value == null) return null;
	const text = String(value).trim();
	return text ? text : null;
}

/** Build Info rows from CRM_Contact; omit empty fields. */
export function buildPartnerInfoRows(contact: any, sourceName?: string): PartnerInfoRow[] {
	if (!contact) return [];
	const rows: PartnerInfoRow[] = [];
	const push = (key: string, label: string, icon: string, value: any) => {
		const text = truthyText(value);
		if (text) rows.push({ key, label, icon, value: text });
	};

	push('Status', 'Status', 'pricetag-outline', contact.Status);
	push('Phone', 'Phone', 'call-outline', contact.WorkPhone || contact.BillingPhone || contact.OtherPhone);
	push('Email', 'Email', 'mail-outline', contact.Email);
	push('Company', 'Company', 'business-outline', contact.CompanyName);
	push('Location', 'Location', 'location-outline', contact.BillingAddress);
	push('Source', 'Source', 'globe-outline', sourceName);
	push('Website', 'Website', 'link-outline', contact.Website);
	push('Code', 'Code', 'barcode-outline', contact.Code);
	return rows;
}

/** Split activities into notes vs the rest. */
export function splitActivities(activities: any[] = []): { activities: any[]; notes: any[] } {
	const notes: any[] = [];
	const rest: any[] = [];
	for (const a of activities || []) {
		if (isNoteActivity(a)) notes.push(a);
		else rest.push(a);
	}
	return { activities: rest, notes };
}

/**
 * Visible tabs.
 * Expanded: Info first; Deals/Docs when data; Activity + Notes last (always).
 * Collapsed does not render tabs; same helper still builds Info-only for consistency.
 */
export function buildVisiblePartnerTabs(bundle: {
	contactLoaded: boolean;
	activities: any[];
	notes: any[];
	deals: any[];
	docs: any[];
	expanded?: boolean;
}): PartnerProfileTab[] {
	if (!bundle.contactLoaded) return [];
	if (bundle.expanded) {
		const tabs: PartnerProfileTab[] = [{ code: 'info', label: 'Info' }];
		if ((bundle.deals || []).length) tabs.push({ code: 'deals', label: 'Deals' });
		if ((bundle.docs || []).length) tabs.push({ code: 'docs', label: 'Docs' });
		tabs.push({ code: 'activity', label: 'Activity' }, { code: 'notes', label: 'Notes' });
		return tabs;
	}
	const tabs: PartnerProfileTab[] = [{ code: 'info', label: 'Info' }];
	if ((bundle.deals || []).length) tabs.push({ code: 'deals', label: 'Deals' });
	if ((bundle.docs || []).length) tabs.push({ code: 'docs', label: 'Docs' });
	if ((bundle.activities || []).length) tabs.push({ code: 'activity', label: 'Activity' });
	if ((bundle.notes || []).length) tabs.push({ code: 'notes', label: 'Notes' });
	return tabs;
}

/** Relative time label for note/activity feed (English keys for translate). */
export function formatRelativeTime(value: any, now: Date = new Date()): string {
	if (!value) return '';
	const d = value instanceof Date ? value : new Date(value);
	if (isNaN(d.getTime())) return '';
	const diffMs = now.getTime() - d.getTime();
	const mins = Math.floor(diffMs / 60000);
	if (mins < 1) return 'Just now';
	if (mins < 60) return mins === 1 ? '1 min ago' : `${mins} mins ago`;
	const hours = Math.floor(mins / 60);
	if (hours < 24) return hours === 1 ? '1 hour ago' : `${hours} hours ago`;
	const days = Math.floor(hours / 24);
	if (days === 1) return 'Yesterday';
	if (days < 7) return `${days} days ago`;
	return d.toLocaleDateString();
}

export function feedAuthor(entry: any): string {
	return truthyText(entry?.CreatedBy) || truthyText(entry?.Name) || '—';
}

export function partnerHeadline(contact: any): string {
	if (!contact) return '';
	const title = truthyText(contact.Title);
	const company = truthyText(contact.CompanyName);
	if (title && company) return `${title} at ${company}`;
	return title || company || truthyText(contact.Code) || '';
}

/** Real photo URL only — no empty-image fallback. */
export function partnerAvatarUrl(contact: any): string | null {
	return truthyText(contact?.Avatar) || truthyText(contact?.ImageURL) || truthyText(contact?.PhotoURL);
}
