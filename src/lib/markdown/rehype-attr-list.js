import { visit } from 'unist-util-visit';

/**
 * rehype plugin for (a useful subset of) Python-Markdown's `attr_list`
 * extension, as used throughout MkDocs / Material content.
 *
 *   ![alt](url){: style="width:300px" }
 *   ![alt](url){ width="300" height="200" }
 *   ![alt](url){ .my-class #my-id }
 *
 * After the markdown -> hast conversion the trailing `{...}` becomes a plain
 * text node immediately following the target element (commonly an <img>). This
 * plugin finds those `{...}` text nodes, parses the attribute list, applies the
 * attributes to the *preceding* element, and removes the literal `{...}` text so
 * it does not leak into the rendered output.
 *
 * Supported tokens inside the braces:
 *   - `.class`            -> adds a class
 *   - `#id`               -> sets the id
 *   - `key="value"`       -> sets an attribute (quoted)
 *   - `key=value`         -> sets an attribute (unquoted)
 *   - bare `word`         -> treated as a class (Material shorthand)
 * A leading `:` (the `{: ... }` form) is ignored.
 *
 * @returns {(tree: import('hast').Root) => void}
 */
export function rehypeAttrList() {
	return (tree) => {
		visit(tree, 'element', (node) => {
			const children = node.children;
			if (!children) return;
			for (let i = 0; i < children.length; i++) {
				const child = children[i];
				if (child.type !== 'text') continue;
				const match = child.value.match(/^\s*\{:?\s*([^}]*)\}/);
				if (!match) continue;

				// Find the preceding element to attach to (skip whitespace-only text).
				let prevIndex = i - 1;
				while (prevIndex >= 0) {
					const prev = children[prevIndex];
					if (prev.type === 'text' && prev.value.trim() === '') {
						prevIndex--;
						continue;
					}
					break;
				}
				const target = prevIndex >= 0 ? children[prevIndex] : null;
				if (!target || target.type !== 'element') continue;

				applyAttrs(target, match[1]);

				// Strip the consumed `{...}` from the text node (keep any trailing text).
				child.value = child.value.slice(match[0].length);
			}
		});
	};
}

/**
 * @param {import('hast').Element} el
 * @param {string} body
 */
function applyAttrs(el, body) {
	el.properties = el.properties || {};
	const props = el.properties;

	// Tokenize: `.class`, `#id`, `key="v"`, `key=v`, or bare `word`.
	const tokenRe = /([.#]?[\w-]+)(?:=("[^"]*"|'[^']*'|[^\s}]+))?/g;
	let m;
	while ((m = tokenRe.exec(body)) !== null) {
		const key = m[1];
		const rawVal = m[2];

		if (key.startsWith('.')) {
			addClass(props, key.slice(1));
		} else if (key.startsWith('#')) {
			props.id = key.slice(1);
		} else if (rawVal !== undefined) {
			const val = unquote(rawVal);
			if (key.toLowerCase() === 'class') {
				for (const c of val.split(/\s+/)) addClass(props, c);
			} else {
				props[key] = val;
			}
		} else {
			// Bare word -> class (Material shorthand, e.g. `{ .center }` vs `{ center }`).
			addClass(props, key);
		}
	}
}

/**
 * @param {Record<string, unknown>} props
 * @param {string} cls
 */
function addClass(props, cls) {
	if (!cls) return;
	const existing = props.className;
	if (Array.isArray(existing)) existing.push(cls);
	else if (typeof existing === 'string') props.className = [existing, cls];
	else props.className = [cls];
}

/**
 * @param {string} v
 * @returns {string}
 */
function unquote(v) {
	if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
		return v.slice(1, -1);
	}
	return v;
}
