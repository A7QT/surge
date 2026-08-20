<!--
	Site-wide error page (e.g. 404s for unknown routes/model slugs).
	SvelteKit renders this automatically whenever a `load` function calls
	`error(...)` or a route fails to match.
-->
<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>{page.status} — Surge</title>
</svelte:head>

<section class="err">
	<div class="grid-bg"></div>
	<div class="wrap">
		<h1 class="display-xl chrome-text">Open circuit</h1>
		<p class="lede" style="margin-top: 24px;">
			This page isn't available. The lineup is still where you left it.
		</p>
		<a href="/" class="btn btn-chrome" style="margin-top: 36px;">Back to Surge</a>
	</div>
</section>

<style>
	.err {
		min-height: 100svh;
		display: flex;
		align-items: center;
		overflow: hidden;
	}
</style>
