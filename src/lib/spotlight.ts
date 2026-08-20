/**
 * Svelte action that tracks the pointer over an element and exposes the
 * local cursor position as CSS custom properties `--mouse-x` / `--mouse-y`
 * (px, relative to the element's border box). Pair with a CSS gradient
 * (e.g. a masked `::before` ring) that reads those properties to render a
 * glow that follows the cursor.
 *
 * Adds a `spotlight` class so the paired CSS only lights up once the
 * action is actually active. Under `prefers-reduced-motion: reduce` the
 * action is a no-op — no class, no listener — so the element falls back
 * to whatever static hover styles already apply.
 *
 * Usage: `<a class="card" use:spotlight>`
 */
export function spotlight(node: HTMLElement) {
	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
		return {};
	}

	node.classList.add('spotlight');

	function handleMove(e: PointerEvent) {
		const rect = node.getBoundingClientRect();
		node.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
		node.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
	}

	node.addEventListener('pointermove', handleMove);

	return {
		destroy() {
			node.removeEventListener('pointermove', handleMove);
		}
	};
}
