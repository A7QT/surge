<script lang="ts">
	// Root layout: renders the sticky nav header and site-wide footer around
	// every page's content, and pulls in global fonts/styles once for the
	// whole app.
	import '@fontsource-variable/archivo/index.css';
	import '@fontsource/ibm-plex-mono/400.css';
	import '@fontsource/ibm-plex-mono/500.css';
	import '@fontsource/ibm-plex-mono/600.css';
	import '$lib/styles/app.css';
	import { page } from '$app/state';

	let { children } = $props();

	// Whether the page has been scrolled past the top — toggles the nav's
	// translucent/blurred background so it reads against page content.
	let scrolled = $state(false);
	// Whether the mobile hamburger menu is expanded.
	let menuOpen = $state(false);

	// Primary nav links, shared between the desktop nav and mobile menu.
	const links = [
		{ href: '/breeze', label: 'Breeze' },
		{ href: '/horizon', label: 'Horizon' },
		{ href: '/x', label: 'X' },
		{ href: '/why-us', label: 'Why Us' }
	];

	$effect(() => {
		// close the mobile menu on navigation
		page.url.pathname;
		menuOpen = false;
	});
</script>

<svelte:head>
	<link rel="icon" href="/surgelogovectorbackground.svg" />
</svelte:head>

<!-- Track scroll position purely to drive the nav's translucent-background state. -->
<svelte:window onscroll={() => (scrolled = window.scrollY > 12)} />

<header class="nav" class:scrolled class:open={menuOpen}>
	<div class="nav-inner">
		<a href="/" class="nav-brand" aria-label="Surge home">
			<img src="/surgelogovectortransparent.svg" alt="" />
			<span>Surge</span>
		</a>

		<nav class="nav-links" aria-label="Primary">
			{#each links as link (link.href)}
				<a
					href={link.href}
					class:active={page.url.pathname === link.href}>{link.label}</a
				>
			{/each}
		</nav>

		<button
			class="burger"
			aria-label="Menu"
			aria-expanded={menuOpen}
			onclick={() => (menuOpen = !menuOpen)}
		>
			<span></span><span></span>
		</button>
	</div>

	{#if menuOpen}
		<nav class="mobile-menu" aria-label="Primary mobile">
			{#each links as link (link.href)}
				<a href={link.href}>{link.label}</a>
			{/each}
		</nav>
	{/if}
</header>

<main>
	{@render children()}
</main>

<footer class="footer">
	<div class="wrap">
		<div class="footer-grid">
			<div class="footer-brand">
				<img src="/surgelogovectortransparent.svg" alt="Surge logo" />
				<p class="footer-tagline">
					E-scooters owned by the people riding them.
				</p>
			</div>
			<div>
				<h4>Machines</h4>
				<div class="footer-col">
					<a href="/breeze">Breeze</a>
					<a href="/horizon">Horizon</a>
					<a href="/x">Surge X</a>
				</div>
			</div>
			<div>
				<h4>Surge</h4>
				<div class="footer-col">
					<a href="/why-us">Why us</a>
				</div>
			</div>
		</div>
		<div class="footer-base">
			<span>© 2026 Surge Mobility</span>
			<span>Drawn, wound, and flashed in-house.</span>
		</div>
	</div>
</footer>

<style>
	.nav {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 100;
		border-bottom: 1px solid transparent;
		transition:
			background 0.3s ease,
			border-color 0.3s ease;
	}

	.nav.scrolled,
	.nav.open {
		background: rgba(11, 11, 13, 0.82);
		backdrop-filter: blur(16px);
		-webkit-backdrop-filter: blur(16px);
		border-bottom-color: var(--line);
	}

	.nav-inner {
		height: var(--nav-h);
		max-width: var(--maxw);
		margin: 0 auto;
		padding: 0 var(--pad);
		display: flex;
		align-items: center;
		gap: 36px;
	}

	.nav-brand {
		display: flex;
		align-items: center;
		gap: 12px;
		margin-right: auto;
	}

	.nav-brand img {
		height: 45px;
		width: auto;
	}

	.nav-brand span {
		font-weight: 900;
		font-size: 19px;
		letter-spacing: 0.22em;
		text-transform: uppercase;
		color: #fff;
	}

	.nav-links {
		display: flex;
		align-items: center;
		gap: 32px;
	}

	.nav-links a {
		font-size: 14.5px;
		font-weight: 500;
		color: var(--silver);
		letter-spacing: 0.02em;
		transition: color 0.2s ease;
	}

	.nav-links a:hover,
	.nav-links a.active {
		color: var(--text);
	}

	.burger {
		display: none;
		flex-direction: column;
		gap: 6px;
		padding: 10px 2px;
	}

	.burger span {
		display: block;
		width: 22px;
		height: 2px;
		background: var(--silver);
		transition: transform 0.3s var(--ease-out);
	}

	.nav.open .burger span:first-child {
		transform: translateY(4px) rotate(45deg);
	}

	.nav.open .burger span:last-child {
		transform: translateY(-4px) rotate(-45deg);
	}

	.mobile-menu {
		display: none;
	}

	@media (max-width: 760px) {
		.nav-links {
			display: none;
		}

		.burger {
			display: flex;
		}

		.mobile-menu {
			display: flex;
			flex-direction: column;
			padding: 4px var(--pad) 22px;
		}

		.mobile-menu a {
			padding: 14px 0;
			font-weight: 700;
			font-size: 19px;
			letter-spacing: -0.01em;
			color: var(--silver);
			border-bottom: 1px solid var(--line);
		}
	}

	main {
		min-height: 100vh;
	}

	/* footer */
	.footer {
		border-top: 1px solid var(--line);
		padding: 64px 0 48px;
	}

	.footer-grid {
		display: grid;
		grid-template-columns: 1.4fr 1fr 1fr;
		gap: 48px;
	}

	.footer-brand img {
		height: 60px;
		margin-bottom: 18px;
	}

	.footer-tagline {
		color: var(--muted);
		font-size: 15px;
		max-width: 32ch;
		text-wrap: pretty;
	}

	.footer h4 {
		font-size: 13px;
		font-weight: 600;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--faint);
		margin-bottom: 16px;
		font-family: var(--font-mono);
	}

	.footer-col {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.footer-col a {
		color: var(--muted);
		font-size: 15px;
		transition: color 0.2s;
	}

	.footer-col a:hover {
		color: var(--text);
	}

	.footer-base {
		margin-top: 56px;
		padding-top: 24px;
		border-top: 1px solid var(--line);
		display: flex;
		justify-content: space-between;
		gap: 16px;
		flex-wrap: wrap;
	}

	.footer-base span {
		font-family: var(--font-mono);
		font-size: 12px;
		letter-spacing: 0.08em;
		color: var(--faint);
	}

	@media (max-width: 760px) {
		.footer-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
