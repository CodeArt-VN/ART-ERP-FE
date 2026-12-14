/** Selectors that must override FullCalendar classic light palette for ART-ERP dark mode. */
export const FC_CLASSIC_DARK_HOST_SELECTORS = ['html.dark', 'html:not(.light):not(.dark)'] as const;

/** CSS custom properties bridged from Ionic/app tokens onto classic theme. */
export const FC_CLASSIC_BRIDGED_VARS = [
	'--fc-classic-background',
	'--fc-classic-foreground',
	'--fc-classic-border',
	'--fc-classic-muted-foreground',
] as const;
