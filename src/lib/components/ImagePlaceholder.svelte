<!--
	Dashed blueprint-style stand-in for a future photo/render. Drop this
	wherever real photography is planned but not shot yet — the label
	documents what should eventually fill the slot.
-->
<script lang="ts">
	let {
		label = 'Image',
		ratio = '4 / 3',
		radius = '18px'
	}: { label?: string; ratio?: string; radius?: string } = $props();
</script>

<div class="img-ph" style="aspect-ratio: {ratio}; border-radius: {radius};" role="img" aria-label={label}>
	<div class="img-ph-inner">
		<span class="mono-label img-ph-label">placeholder</span>
	</div>
</div>

<style>
	.img-ph {
		position: relative;
		width: 100%;
		border: 1px dashed var(--line-strong);
		background: var(--ink-2);
		overflow: hidden;
	}

	.img-ph-inner {
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 12px;
		color: var(--faint);
		text-align: center;
		padding: 12px;
	}

	.img-ph-label {
		max-width: 24ch;
	}
</style>
