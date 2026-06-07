import { visit } from 'unist-util-visit';

/**
 * remark plugin — second half of the Material admonition pipeline.
 *
 * The string preprocessor (`admonitions.js`) has already rewritten admonitions
 * into blockquotes whose first line is a marker:
 *
 *   > [!ADMONITION kind="note" title="Title" collapsible="true" open="true"]
 *
 * This plugin finds those blockquotes, strips the marker, and rewrites the node
 * into either:
 *   - a <div class="admonition admonition-<kind>"> with a <p class="admonition-title">, or
 *   - a <details class="admonition ..."> with a <summary> (when collapsible).
 *
 * The body children are left untouched (already-parsed mdast), so nested
 * markdown renders normally.
 *
 * @returns {(tree: import('mdast').Root) => void}
 */
export function remarkAdmonitions() {
	return (tree) => {
		visit(tree, 'blockquote', (node) => {
			const first = node.children[0];
			if (!first || first.type !== 'paragraph') return;
			const firstChild = first.children[0];
			if (!firstChild) return;

			// The `[!ADMONITION ...]` marker can be parsed two ways depending on the
			// markdown processor:
			//   (a) a plain text node:        "[!ADMONITION ...]\nbody"
			//   (b) a shortcut linkReference: linkReference > text "!ADMONITION ..."
			//       (CommonMark treats `[...]` as a reference link). mdsvex does this.
			/** @type {string | undefined} */
			let attrBody;

			if (firstChild.type === 'text') {
				const match = firstChild.value.match(/^\[!ADMONITION([^\]]*)\]\s*\n?/);
				if (!match) return;
				attrBody = match[1];
				// Strip the marker; whatever's left stays as leading body text.
				firstChild.value = firstChild.value.slice(match[0].length);
			} else if (firstChild.type === 'linkReference') {
				const inner = firstChild.children?.[0];
				if (!inner || inner.type !== 'text') return;
				const m = inner.value.match(/^!ADMONITION([^\]]*)$/);
				if (!m) return;
				attrBody = m[1];
				// Remove the linkReference marker node entirely.
				first.children.shift();
				// The following text node usually starts with the newline that
				// separated the marker line from the body; trim one leading newline.
				const next = first.children[0];
				if (next && next.type === 'text') next.value = next.value.replace(/^\n/, '');
			} else {
				return;
			}

			if (attrBody === undefined) return;

			const attrs = parseAttrs(attrBody);
			const kind = attrs.kind || 'note';
			const title = attrs.title ?? defaultTitle(kind);
			const collapsible = attrs.collapsible === 'true';
			const open = attrs.open === 'true';

			// If the first paragraph is now empty, drop it.
			if (
				first.children.length === 0 ||
				(first.children.length === 1 &&
					first.children[0].type === 'text' &&
					first.children[0].value === '')
			) {
				node.children.shift();
			}

			const className = ['admonition', `admonition-${kind}`];

			if (collapsible) {
				/** @type {any} */
				const summary = {
					type: 'paragraph',
					data: {
						hName: 'summary',
						hProperties: { className: ['admonition-title'] }
					},
					children: [{ type: 'text', value: title }]
				};
				node.children.unshift(summary);
				attachHast(node, 'details', {
					className,
					...(open ? { open: true } : {})
				});
			} else {
				/** @type {any} */
				const titleNode = {
					type: 'paragraph',
					data: {
						hName: 'p',
						hProperties: { className: ['admonition-title'] }
					},
					children: [{ type: 'text', value: title }]
				};
				node.children.unshift(titleNode);
				attachHast(node, 'div', { className });
			}
		});
	};
}

/**
 * @param {any} node
 * @param {string} hName
 * @param {Record<string, unknown>} hProperties
 */
function attachHast(node, hName, hProperties) {
	node.data = node.data || {};
	node.data.hName = hName;
	node.data.hProperties = { ...(node.data.hProperties || {}), ...hProperties };
}

/**
 * Parse `kind="note" title="A \"quoted\" title" collapsible="true"` attribute
 * strings into a record.
 * @param {string} raw
 * @returns {Record<string, string>}
 */
function parseAttrs(raw) {
	/** @type {Record<string, string>} */
	const attrs = {};
	const re = /(\w+)="((?:[^"\\]|\\.)*)"/g;
	let m;
	while ((m = re.exec(raw)) !== null) {
		attrs[m[1]] = m[2].replace(/\\"/g, '"').replace(/\\\\/g, '\\');
	}
	return attrs;
}

/**
 * @param {string} kind
 * @returns {string}
 */
function defaultTitle(kind) {
	return kind.charAt(0).toUpperCase() + kind.slice(1);
}
