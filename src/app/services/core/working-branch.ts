export interface WorkingBranchNode {
	Id: number | string;
	disabled?: boolean;
}

/**
 * Working branch for the user who just loaded.
 * savedBranchId must already be that user's stored value.
 * A node is selectable only when it is in the list and not disabled.
 * Otherwise use defaultBranchId when that node is selectable, then the first selectable node.
 */
export function resolveWorkingBranch(
	branches: WorkingBranchNode[] | null | undefined,
	savedBranchId: number | string | null | undefined,
	defaultBranchId: number | string | null | undefined
): number | string | null {
	const list = branches || [];
	const selectable = (id: number | string | null | undefined) => {
		if (id == null || id === '') {
			return null;
		}
		const node = list.find((d) => d.Id == id && d.disabled !== true);
		return node ? node.Id : null;
	};
	const saved = selectable(savedBranchId);
	if (saved != null) {
		return saved;
	}
	const fallback = selectable(defaultBranchId);
	if (fallback != null) {
		return fallback;
	}
	const first = list.find((d) => d.disabled !== true);
	return first ? first.Id : null;
}
