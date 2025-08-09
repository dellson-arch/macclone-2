/**
 * Usage: manually call `portal(el, target)` where `el` is an HTMLElement to move,
 * and `target` is a CSS selector or HTMLElement.
 *
 * @param {HTMLElement} el - The element to portal
 * @param {HTMLElement|string} target - CSS selector string or DOM node
 */
export function portal(el, target = 'body') {
	let targetEl;

	async function waitForTarget(selector) {
		return new Promise((resolve) => {
			requestAnimationFrame(() => {
				resolve(document.querySelector(selector));
			});
		});
	}

	async function update(newTarget) {
		target = newTarget;

		if (typeof target === 'string') {
			targetEl = document.querySelector(target);
			if (!targetEl) {
				targetEl = await waitForTarget(target);
			}
			if (!targetEl) {
				throw new Error(`No element found matching CSS selector: "${target}"`);
			}
		} else if (target instanceof HTMLElement) {
			targetEl = target;
		} else {
			throw new TypeError(
				`Invalid portal target type: ${
					target === null ? 'null' : typeof target
				}. Expected a string (CSS selector) or an HTMLElement.`
			);
		}

		targetEl.appendChild(el);
		el.hidden = false;
	}

	function destroy() {
		if (el.parentNode) {
			el.parentNode.removeChild(el);
		}
	}

	update(target);

	return {
		update,
		destroy,
	};
}
