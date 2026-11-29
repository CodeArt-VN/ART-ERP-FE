/**
 * Keep an Ionic overlay menu in sync with app visibility.
 * Hiding with [hidden] alone still lets MenuController open it and lock body scroll.
 */
export async function setOverlayMenuEnabled(
	menu: { enable: (enabled: boolean, menuId?: string) => Promise<unknown>; close: (menuId?: string) => Promise<unknown> },
	menuId: string,
	enabled: boolean
): Promise<void> {
	if (!enabled) {
		await menu.close(menuId);
	}
	await menu.enable(enabled, menuId);
}

/**
 * Re-measure ion-content fullscreen offsets after the menu becomes layout-visible.
 * Ionic only auto-recalculates on window resize; first paint often runs while the menu is still display:none.
 */
export async function recalculateIonContentDimensions(
	content: { recalculateDimensions?: () => Promise<void> } | null | undefined
): Promise<void> {
	if (typeof content?.recalculateDimensions !== 'function') {
		return;
	}
	await content.recalculateDimensions();
}
