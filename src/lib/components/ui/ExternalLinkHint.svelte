<script lang="ts">
	let { label }: { label: string } = $props();
</script>

<span class="c-external-hint" aria-hidden="true">↗</span><span class="l-sr-only">
	{` (${label})`}
</span>

<style>
	.c-external-hint {
		display: inline-block;
		margin-inline-start: 0.2em;
		font-size: 0.9em;
		line-height: 1;
	}
</style>
