<!--
	Product page for a single model (route `/[model]`, e.g. `/breeze`).
	`data.model` and `data.next` come from this route's `+page.ts` loader.
	Statically prerendered for every slug in `$lib/data/models` (see the
	`entries` export in `+page.ts`).
-->
<script lang="ts">
	import { reveal } from '$lib/reveal';
	import ImagePlaceholder from '$lib/components/ImagePlaceholder.svelte';

	let { data } = $props();

	// Split the spec sheet roughly in half so it renders as two side-by-side
	// columns instead of one long list.
	const half = $derived(Math.ceil(data.model.sheet.length / 2));
</script>

<svelte:head>
	<title>{data.model.name} — {data.model.voltage}V | Surge</title>
	<meta name="description" content="{data.model.name}: {data.model.lede}" />
</svelte:head>

{#key data.model.slug}
	<!--
		Keying the whole page on the slug forces Svelte to destroy and
		recreate this block on navigation between models, so `use:reveal`
		animations replay instead of silently no-op-ing on already-mounted
		nodes.
	-->
	<!-- ============ PRODUCT HERO ============ -->
	<section class="product-hero">
		<div class="wrap">
			<div class="product-hero-head">
				<div>
					<h1 class="display-xl chrome-text hero-enter he-2">
						{data.model.name}
					</h1>
				</div>
				<p class="lede hero-enter he-3" style="max-width: 38ch;">{data.model.lede}</p>
			</div>
			<div class="card vitals hero-enter he-4" use:reveal>
				<div class="vital">
					<span class="vital-num">{data.model.voltage}<span class="vital-unit">V</span></span>
					<span class="mono-label">System voltage</span>
				</div>
				<div class="vital">
					<span class="vital-num"
						>{data.model.peakWatts.toLocaleString('en-US')}<span class="vital-unit">W</span></span
					>
					<span class="mono-label">Peak power</span>
				</div>
				<div class="vital">
					<span class="vital-num vital-word">{data.model.motors.split(' ')[0]}</span>
					<span class="mono-label">Hub motor{data.model.motors === 'Dual motor' ? 's' : ''}</span>
				</div>
			</div>
			<div class="product-hero-image" use:reveal={{ delay: 80 }} style="margin-top: 48px;">
				<ImagePlaceholder label="{data.model.name} — 3/4 studio shot" ratio="21 / 9" />
			</div>
		</div>
	</section>

	<hr class="hr" />

	<!-- ============ PLATFORM ============ -->
	<section class="section-pad">
		<div class="wrap">
			<h2 class="display-lg" use:reveal style="max-width: 18ch;">{data.model.platformHead}</h2>
			<div class="platform-rows" style="margin-top: 56px;">
				{#each data.model.platform as row (row.title)}
					<div class="platform-row" use:reveal>
						<div class="platform-row-image">
							<ImagePlaceholder label={row.title} ratio="1 / 1" radius="10px" />
						</div>
						<h3>{row.title}<span>{row.sub}</span></h3>
						<p>{row.body}</p>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- ============ SPEC SHEET ============ -->
	<section class="section-pad" style="background: var(--ink-2);">
		<div class="wrap">
			<h2 class="display-md" use:reveal>Spec sheet. No padding.</h2>
			<p class="lede" use:reveal={{ delay: 60 }} style="margin-top: 18px; font-size: 17px;">
				If a number isn't here, we haven't measured it yet — and we don't print numbers we
				haven't measured.
			</p>
			<div class="sheet" use:reveal={{ delay: 120 }} style="margin-top: 48px;">
				<div>
					{#each data.model.sheet.slice(0, half) as row (row.name)}
						<div class="spec-row">
							<span class="spec-name">{row.name}</span>
							<span class="spec-val" class:volt={row.volt}>{row.val}</span>
						</div>
					{/each}
				</div>
				<div>
					{#each data.model.sheet.slice(half) as row (row.name)}
						<div class="spec-row">
							<span class="spec-name">{row.name}</span>
							<span class="spec-val" class:volt={row.volt}>{row.val}</span>
						</div>
					{/each}
				</div>
			</div>
		</div>
	</section>

	<!-- ============ NEXT ============ -->
	<!-- Links to the next model in the lineup (wraps back to the first after the last). -->
	<section class="next-band">
		<a href="/{data.next.slug}" class="wrap next-inner">
			<div class="next-thumb">
				<ImagePlaceholder label={data.next.name} ratio="1 / 1" radius="10px" />
			</div>
			<span class="mono-label">Next machine</span>
			<span class="next-name display-lg chrome-text">{data.next.name}</span>
			<span class="next-arrow" aria-hidden="true">→</span>
		</a>
	</section>
{/key}

<style>
	.product-hero {
		padding-top: calc(var(--nav-h) + clamp(48px, 8vh, 96px));
		padding-bottom: clamp(48px, 7vh, 80px);
	}

	.product-hero-head {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 32px;
		flex-wrap: wrap;
	}

	.vitals {
		margin-top: 48px;
		border-radius: 22px;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
	}

	.vital {
		padding: clamp(28px, 4vw, 48px) clamp(20px, 3vw, 44px);
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		gap: 12px;
	}

	.vital + .vital {
		border-left: 1px solid var(--line);
	}

	.vital-num {
		display: block;
		width: 100%;
		font-weight: 900;
		font-size: clamp(44px, 5.4vw, 84px);
		line-height: 1;
		letter-spacing: -0.04em;
		color: transparent;
		-webkit-text-stroke: 1.5px rgba(201, 205, 212, 0.42);
		font-variant-numeric: tabular-nums;
		text-transform: uppercase;
		white-space: nowrap;
	}

	.vital-unit {
		font-size: 0.45em;
		-webkit-text-stroke-width: 1.2px;
		vertical-align: 0.55em;
		margin-left: 0.06em;
	}

	.product-hero-image {
		width: 100%;
	}

	@media (max-width: 760px) {
		.vitals {
			grid-template-columns: 1fr;
		}

		.vital + .vital {
			border-left: none;
			border-top: 1px solid var(--line);
		}
	}

	/* platform rows */
	.platform-rows {
		display: flex;
		flex-direction: column;
	}

	.platform-row {
		display: grid;
		grid-template-columns: 96px 0.8fr 1.4fr;
		gap: 28px;
		align-items: start;
		padding: 34px 0;
		border-top: 1px solid var(--line);
	}

	.platform-row-image {
		width: 96px;
	}

	.platform-row:last-child {
		border-bottom: 1px solid var(--line);
	}

	.platform-row h3 {
		font-size: 24px;
		letter-spacing: -0.015em;
	}

	.platform-row h3 span {
		display: block;
		font-family: var(--font-mono);
		font-size: 12px;
		font-weight: 500;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--faint);
		margin-top: 8px;
	}

	.platform-row p {
		color: var(--muted);
		font-size: 15.5px;
		text-wrap: pretty;
		max-width: 58ch;
	}

	@media (max-width: 800px) {
		.platform-row {
			grid-template-columns: 1fr;
		}

		.platform-row-image {
			width: 72px;
		}
	}

	/* sheet */
	.sheet {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 0 clamp(40px, 6vw, 96px);
	}

	.sheet > div > .spec-row:first-child {
		border-top: 1px solid var(--line);
	}

	@media (max-width: 760px) {
		.sheet {
			grid-template-columns: 1fr;
		}

		.sheet > div:last-child > .spec-row:first-child {
			border-top: none;
		}
	}

	/* next band */
	.next-band {
		border-top: 1px solid var(--line);
	}

	.next-inner {
		display: flex;
		align-items: center;
		gap: 28px;
		padding-top: 56px;
		padding-bottom: 56px;
	}

	.next-thumb {
		width: 64px;
		flex-shrink: 0;
	}

	.next-arrow {
		margin-left: auto;
		font-size: 38px;
		font-weight: 900;
		color: var(--silver);
		transition: transform 0.3s var(--ease-out);
	}

	.next-inner:hover .next-arrow {
		transform: translateX(10px);
	}

	@media (max-width: 640px) {
		.next-inner {
			flex-wrap: wrap;
			gap: 10px 20px;
		}
	}
</style>
