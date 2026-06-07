/**
 * UTF-8 safe base64 decode for the browser. Mirrors the encoder in
 * `src/lib/markdown/highlight.js`.
 */
export function decodeBase64(encoded: string): string {
	const bin = atob(encoded);
	const bytes = new Uint8Array(bin.length);
	for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
	return new TextDecoder().decode(bytes);
}
