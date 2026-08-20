<!--
	Homepage: hero headline, brand manifesto, and the lineup grid that links
	out to each model's product page (`/[model]`). Model data (name,
	voltage, card copy, etc.) is sourced from `$lib/data/models` so this
	page never hardcodes per-scooter details.
-->
<script lang="ts">
	import { models } from '$lib/data/models';
	import { reveal } from '$lib/reveal';
	import { spotlight } from '$lib/spotlight';
	import ImagePlaceholder from '$lib/components/ImagePlaceholder.svelte';
</script>

<svelte:head>
	<title>Surge - Yours, all the way down</title>
	<meta
		name="description"
		content="Surge builds e-scooters that answer to the rider: frames drawn in-house, open firmware, published schematics. Breeze 52V, Horizon 60V, Surge X 72V."
	/>
</svelte:head>

<!-- ============ HERO ============ -->
<section class="hero">
	<div class="grid-bg"></div>

	<div class="hero-main">
		<div class="wrap hero-inner">
			<h1 class="hero-headline chrome-text hero-enter he-2">
				Ready <span style="margin-left: 1px">when</span> you are.
			</h1>
			<p class="lede hero-sub hero-enter he-3">
				Every layer of a Surge is ours to build and yours to open. Three machines that answer to
				the rider, not us.
			</p>
			<div class="hero-ctas hero-enter he-4">
				<a class="btn btn-chrome hero-lineup-btn" href="#lineup">See the lineup</a>
				<a class="btn btn-ghost" href="/why-us">Why us</a>
			</div>
		</div>
	</div>

	<!-- voltage trace: purely decorative animated oscilloscope-style squiggle -->
	<svg class="waveform" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
		<path
			class="wave-dim"
			d="M0,60 L300,60 L330,60 L350,18 L370,102 L390,42 L405,78 L420,60 L740,60 L770,60 L790,10 L812,110 L832,35 L848,82 L864,60 L1180,60 L1210,60 L1228,22 L1248,98 L1266,45 L1280,72 L1294,60 L1440,60"
			fill="none"
		/>
		<path
			class="wave-hot"
			d="M0,60 L300,60 L330,60 L350,18 L370,102 L390,42 L405,78 L420,60 L740,60 L770,60 L790,10 L812,110 L832,35 L848,82 L864,60 L1180,60 L1210,60 L1228,22 L1248,98 L1266,45 L1280,72 L1294,60 L1440,60"
			fill="none"
		/>
	</svg>

	<div class="hero-foot hero-enter he-4">
		<div class="wrap stat-strip">
			<div class="stat">
				<b>Quality first</b>
				<span class="mono-label">a scooter built to last</span>
			</div>
			<div class="stat">
				<b>Fix it yourself</b>
				<span class="mono-label">use standard tools</span>
			</div>
			<div class="stat">
				<b>Yours to take apart</b>
				<span class="mono-label">Nothing sealed away</span>
			</div>
			<div class="stat">
				<b>No holding back</b>
				<span class="mono-label">Ride without limits</span>
			</div>
		</div>
	</div>
</section>

<!-- ============ SHOWCASE ============ -->
<section class="section-pad showcase-pad">
	<div class="wrap" use:reveal>
		<ImagePlaceholder label="Hero shot — full lineup, studio" ratio="21 / 9" />
	</div>
</section>

<!-- ============ MANIFESTO ============ -->
<section class="section-pad">
	<div class="wrap">
		<div class="manifesto-intro">
			<h2 class="display-lg" use:reveal style="max-width: 16ch;">The long way around.</h2>
			<p class="lede" use:reveal={{ delay: 60 }}>
				Most other scooter companies pick from a catalog, put their logo everywhere and race each
				other to the bottom of the price chart. We spent that time actually improving.
			</p>
		</div>
		<div class="manifesto-grid" use:reveal={{ delay: 120 }} style="margin-top: 56px;">
			<div class="manifesto-cell">
				<h3>Our geometry, our metal</h3>
				<p>
					Not chosen from a list. Every part is serviceable with standard tools and built to
					outlive its insides.
				</p>
			</div>
			<div class="manifesto-cell">
				<h3>SurgeKurrent inside</h3>
				<p>
					Every machine runs our SurgeKurrent controller. Basically our fancy way to say
					the controller we spent ages perfecting. It's open source!
				</p>
			</div>
			<div class="manifesto-cell">
				<h3>No remote leash</h3>
				<p>
					Your Surge doesn't phone home for permission. No update locks the throttle, bricks the
					battery, or holds a feature hostage until you pay up.
				</p>
			</div>
		</div>
	</div>
</section>

<!-- ============ LINEUP ============ -->
<section class="section-pad" id="lineup" style="scroll-margin-top: calc(var(--nav-h) + 16px);">
	<div class="wrap">
		<h2 class="display-lg" use:reveal>The lineup.</h2>
		<div class="lineup-grid" style="margin-top: 56px;">
			{#each models as m, i (m.slug)}
				<a
					class="card lineup-card"
					href="/{m.slug}"
					use:reveal={{ delay: i * 70 }}
					use:spotlight
				>
					<div class="lineup-head">
						<h3>{m.name}</h3>
						<span class="mono-label">{m.motors}</span>
					</div>
					<div class="lineup-voltage" aria-hidden="true">
						{m.voltage}<span class="v-unit">V</span>
					</div>
					<p class="mono-label bright statline">{m.statline}</p>
					<p class="card-line">{m.cardLine}</p>
					<span class="lineup-cta btn btn-ghost">Explore →</span>
				</a>
			{/each}
		</div>
	</div>
</section>

<hr class="hr" />

<style>
	/* hero */
	.hero {
		min-height: 100svh;
		display: flex;
		flex-direction: column;
		padding-top: var(--nav-h);
		overflow: hidden;
	}

	.hero-main {
		flex: 1;
		display: flex;
		align-items: center;
		position: relative;
		z-index: 2;
		width: 100%;
	}

	.hero-inner {
		width: 100%;
	}

	.hero-headline {
		font-size: clamp(44px, 6.4vw, 92px);
		font-weight: 900;
		letter-spacing: -0.035em;
		line-height: 0.96;
		text-transform: uppercase;
		max-width: 14ch;
		margin-top: 18px;
	}

	.hero-sub {
		margin-top: 28px;
		max-width: 40ch;
	}

	.hero-ctas {
		display: flex;
		gap: 14px;
		margin-top: 40px;
		flex-wrap: wrap;
	}

	.hero-lineup-btn {
		transition:
			transform 0.25s var(--ease-out),
			box-shadow 0.25s ease;
	}

	.hero-lineup-btn:hover {
		transform: translateY(-3px) scale(1.025);
		box-shadow:
			inset 0 1px 0 rgba(255, 255, 255, 0.9),
			0 12px 34px rgba(0, 0, 0, 0.65),
			0 0 30px rgba(235, 238, 243, 0.58);
	}

	/* hero foot */
	.hero-foot {
		border-top: 1px solid var(--line);
		position: relative;
		z-index: 2;
	}

	.stat-strip {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
	}

	.stat {
		padding: 22px 22px 26px;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 5px;
		border-left: 1px solid var(--line);
		text-align: center;
	}

	.stat:first-child {
		border-left: none;
	}

	.stat b {
		font-family: var(--font-mono);
		font-weight: 600;
		font-size: clamp(16px, 1.5vw, 20px);
		letter-spacing: 0.02em;
		color: var(--silver);
	}

	@media (max-width: 900px) {
		.stat-strip {
			grid-template-columns: repeat(2, 1fr);
			row-gap: 4px;
		}

		.stat:nth-child(3) {
			border-left: none;
		}
	}

	/* waveform */
	.waveform {
		position: relative;
		z-index: 1;
		width: 100%;
		height: 110px;
		margin-top: -40px;
	}

	.waveform path {
		stroke-width: 1.5;
		vector-effect: non-scaling-stroke;
	}

	.wave-dim {
		stroke: rgba(235, 238, 243, 0.07);
	}

	.wave-hot {
		stroke: rgba(201, 205, 212, 0.7);
		stroke-dasharray: 90 2400;
		filter: drop-shadow(0 0 5px rgba(201, 205, 212, 0.6));
		animation: trace 8s linear infinite;
	}

	@keyframes trace {
		from {
			stroke-dashoffset: 2490;
		}
		to {
			stroke-dashoffset: -2400;
		}
	}

	/* showcase */
	.showcase-pad {
		padding-top: clamp(56px, 8vw, 112px);
		padding-bottom: 0;
	}

	/* manifesto */
	.manifesto-intro {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 48px;
	}

	.manifesto-intro .lede {
		flex: 0 0 auto;
		width: min(34ch, 38%);
		padding-bottom: 6px;
	}

	@media (max-width: 900px) {
		.manifesto-intro {
			flex-direction: column;
			align-items: stretch;
			gap: 22px;
		}

		.manifesto-intro .lede {
			width: auto;
		}
	}

	.manifesto-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1px;
		background: var(--line);
		border: 1px solid var(--line);
		border-radius: 18px;
		overflow: hidden;
	}

	.manifesto-cell {
		background: var(--ink-2);
		padding: 36px 32px 40px;
		display: flex;
		flex-direction: column;
		gap: 14px;
	}

	.manifesto-cell h3 {
		font-size: 21px;
		letter-spacing: -0.01em;
	}

	.manifesto-cell p {
		color: var(--muted);
		font-size: 15.5px;
		text-wrap: pretty;
	}

	@media (max-width: 900px) {
		.manifesto-grid {
			grid-template-columns: 1fr;
		}
	}

	/* lineup */
	#lineup .display-lg {
		text-align: center;
	}

	.lineup-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 20px;
	}

	.lineup-card {
		position: relative;
		padding: 28px;
		display: flex;
		flex-direction: column;
		transition:
			transform 0.25s ease,
			border-color 0.25s ease;
	}

	.lineup-card:hover {
		transform: translateY(-4px);
		border-color: var(--line-strong);
	}

	/* mouse-follow border glow — only lit up when `spotlight` (set by the
	   use:spotlight action) is present; prefers-reduced-motion falls back
	   to the plain border-color hover above. */
	.lineup-card:global(.spotlight)::before {
		content: '';
		position: absolute;
		inset: 0;
		border-radius: inherit;
		padding: 1px;
		background: radial-gradient(
			240px circle at var(--mouse-x, 50%) var(--mouse-y, 50%),
			rgba(235, 238, 243, 0.85),
			rgba(201, 205, 212, 0.25) 40%,
			transparent 70%
		);
		-webkit-mask:
			linear-gradient(#fff 0 0) content-box,
			linear-gradient(#fff 0 0);
		-webkit-mask-composite: xor;
		mask:
			linear-gradient(#fff 0 0) content-box,
			linear-gradient(#fff 0 0);
		mask-composite: exclude;
		opacity: 0;
		transition: opacity 0.3s ease;
		pointer-events: none;
	}

	.lineup-card:global(.spotlight):hover::before {
		opacity: 1;
	}

	.lineup-head {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.lineup-head h3 {
		font-size: 26px;
		text-transform: uppercase;
		letter-spacing: -0.01em;
	}

	.lineup-voltage {
		font-weight: 900;
		font-size: clamp(72px, 7vw, 104px);
		line-height: 1;
		letter-spacing: -0.04em;
		margin: 28px 0 30px;
		color: transparent;
		-webkit-text-stroke: 1.5px rgba(201, 205, 212, 0.38);
		font-variant-numeric: tabular-nums;
		transition: -webkit-text-stroke-color 0.3s ease;
	}

	.lineup-card:hover .lineup-voltage {
		-webkit-text-stroke-color: rgba(235, 238, 243, 0.75);
	}

	.v-unit {
		font-size: 0.45em;
		-webkit-text-stroke-width: 1.2px;
		vertical-align: 0.55em;
		margin-left: 0.06em;
	}

	.statline {
		padding-top: 14px;
		border-top: 1px solid var(--line);
	}

	.card-line {
		color: var(--muted);
		font-size: 15px;
		margin-top: 8px;
		text-wrap: pretty;
	}

	.lineup-cta {
		margin-top: 22px;
		align-self: flex-start;
	}

	@media (max-width: 900px) {
		.lineup-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
