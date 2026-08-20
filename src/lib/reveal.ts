/**
 * Svelte action that fades/slides an element into view the first time it
 * scrolls into the viewport, via an `IntersectionObserver`.
 *
 * It adds a `reveal` class immediately (expected to be styled as the
 * "hidden"/pre-animation state in CSS), then adds `revealed` once the
 * element crosses the intersection threshold — CSS transitions on
 * `.reveal.revealed` (see `app.css`) drive the actual animation.
 *
 * The observer only fires once per element: it unobserves itself as soon
 * as the element has been revealed, so re-scrolling past it does nothing.
 *
 * Usage: `<div use:reveal>` or `<div use:reveal={{ delay: 120 }}>` to
 * stagger multiple elements (e.g. items in a `#each` loop).
 */
export function reveal(node: HTMLElement, opts: { delay?: number } = {}) {
	node.classList.add('reveal');
	// Exposed as a CSS custom property so app.css can apply it as a
	// transition-delay without this action needing to know about timing.
	if (opts.delay) node.style.setProperty('--reveal-delay', `${opts.delay}ms`);

	const io = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					node.classList.add('revealed');
					// One-shot: don't keep watching after the reveal has happened.
					io.unobserve(node);
				}
			}
		},
		// threshold: trigger once 12% of the element is visible.
		// rootMargin: trigger slightly before the element reaches the very
		// bottom of the viewport (5% early), so the animation feels timely.
		{ threshold: 0.12, rootMargin: '0px 0px -5% 0px' }
	);
	io.observe(node);

	return {
		destroy() {
			io.disconnect();
		}
	};
}
