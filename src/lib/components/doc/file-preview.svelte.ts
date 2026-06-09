export type FilePreviewKind = 'image' | 'pdf';

export interface FilePreviewItem {
	href: string;
	kind: FilePreviewKind;
	title: string;
}

export const filePreviewState = $state<{ item: FilePreviewItem | null }>({
	item: null
});

export function openFilePreview(item: FilePreviewItem) {
	filePreviewState.item = item;
}

export function closeFilePreview() {
	filePreviewState.item = null;
}
