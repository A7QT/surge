<!--
	"Why Us" page: static marketing content contrasting Surge's approach
	against generic/dropship scooters. No route data; all copy is local.
-->
<script lang="ts">
	import { reveal } from '$lib/reveal';

	// Four value-proposition cards shown in the "What we promise you" grid.
	const promises = [
		{
			title: "It's yours to repair",
			body: 'Replace the battery, swap the controller, change the tires. Standard connections and accessible screws.'
		},
		{
			title: "It's yours to tune",
			body: 'Our SurgeKurrent firmware is open and customizable. Profiles, settings, you name it - yours.'
		},
		{
			title: "It's yours to keep",
			body: ' Reliable hydraulic brakes because they stop the machine, not because it reads well on a spec sheet.'
		},
		{
			title: "It's yours to own",
			body: 'Your Surge never phones home for permission. No update will ever lock, track, or hold a feature hostage on your machine.'
		}
	];

	// Side-by-side comparison rows: [generic scooter, Surge equivalent].
	const compare: [string, string][] = [
		['Catalog frame, fourth logo this year', 'Frame modelled specifically for this machine'],
		['Sealed controller, epoxy on the pins', 'Open SurgeKurrent for you to tinker with.'],
		['"60km range" — 55kg rider, zero wind', 'Numbers we measured ourselves.'],
		['Warranty... until you need it.', 'A promise we legally have to keep.'],
		['Firmware update? New scooter.', 'Firmware update? Do it over the air or flash it yourself.']
	];
</script>

<svelte:head>
	<title>Why Surge? - The scooter for riders</title>
	<meta
		name="description"
		content="Most e-scooters are built to be thrown away. Surge builds the opposite: frames drawn in-house, open firmware, published schematics, parts that stay stocked. Built by riders, for riders."
	/>
</svelte:head>

<!-- ============ HERO ============ -->
<section class="w-hero">
	<div class="grid-bg"></div>
	<div class="wrap">
		<h1 class="display-xl chrome-text hero-enter he-2" style="max-width: 12ch;">
			Disposable is a design choice
		</h1>
		<p class="lede hero-enter he-3" style="margin-top: 28px; max-width: 60ch;">
			Most electric scooters are built to be thrown away: cheapest parts, sealed shut, dead the
			day the battery cooks. That's a decision, not a tragedy.
		</p>
	</div>
</section>

<hr class="hr" />

<!-- ============ PROMISES ============ -->
<section class="section-pad">
	<div class="wrap">
		<h2 class="display-lg" use:reveal style="max-width: 16ch;">What we promise you</h2>
		<p class="lede" use:reveal={{ delay: 60 }} style="margin-top: 22px;">
			Not values on a wall. Constraints we designed the machines around.
		</p>
		<div class="promise-grid" style="margin-top: 56px;">
			{#each promises as p, i (p.title)}
				<div class="card promise-card" use:reveal={{ delay: i * 60 }}>
					<h3>{p.title}</h3>
					<p>{p.body}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- ============ COMPARISON ============ -->
<section class="section-pad" style="background: var(--ink-2);">
	<div class="wrap">
		<h2 class="display-lg" use:reveal style="max-width: 18ch;">Surge vs. the dropship special.</h2>
		<p class="lede" use:reveal={{ delay: 60 }} style="margin-top: 22px;">
			The honest difference between a machine designed to be owned and one designed to be
			replaced.
		</p>

		<div class="compare" use:reveal={{ delay: 90 }} style="margin-top: 48px;">
			<div class="compare-head mono-label">The dropship special</div>
			<div class="compare-head mono-label bright">A Surge</div>
			{#each compare as [them, us], i (i)}
				<div class="compare-cell them">{them}</div>
				<div class="compare-cell us">{us}</div>
			{/each}
		</div>
	</div>
</section>

<!-- ============ CLOSING ============ -->
<section class="section-pad closing">
	<div class="wrap">
		<h2 class="display-lg chrome-text" use:reveal>Buy it once.<br />Open it whenever.</h2>
		<p class="lede" use:reveal={{ delay: 60 }} style="margin: 24px auto 0;">
			Three machines, one open platform, and a scooter that's yours.
		</p>
	</div>
</section>

<style>
	.w-hero {
		padding-top: calc(var(--nav-h) + clamp(64px, 12vh, 120px));
		padding-bottom: clamp(56px, 9vh, 96px);
		overflow: hidden;
	}

	/* promises */
	.promise-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 20px;
	}

	.promise-card {
		padding: 32px 30px 36px;
	}

	.promise-card h3 {
		font-size: 21px;
		letter-spacing: -0.01em;
	}

	.promise-card p {
		color: var(--muted);
		font-size: 15.5px;
		margin-top: 12px;
		text-wrap: pretty;
	}

	@media (max-width: 800px) {
		.promise-grid {
			grid-template-columns: 1fr;
		}
	}

	/* comparison */
	.compare {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0 clamp(24px, 4vw, 64px);
	}

	.compare-head {
		padding-bottom: 16px;
		border-bottom: 1px solid var(--line-strong);
	}

	.compare-cell {
		padding: 17px 0;
		border-bottom: 1px solid var(--line);
		font-size: 15.5px;
		line-height: 1.5;
	}

	.compare-cell.them {
		color: var(--faint);
	}

	.compare-cell.us {
		color: var(--text);
	}

	@media (max-width: 700px) {
		.compare {
			grid-template-columns: 1fr;
		}

		.compare-head:nth-child(2) {
			margin-top: 36px;
		}

		/* interleave order on mobile: stack columns whole */
		.compare {
			grid-auto-flow: row;
		}
	}

	/* closing */
	.closing .wrap {
		text-align: center;
		display: flex;
		flex-direction: column;
		align-items: center;
	}
</style>
