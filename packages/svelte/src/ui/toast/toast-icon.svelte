<script lang="ts">
	import CheckCircleIcon from "phosphor-svelte/lib/CheckCircleIcon";
	import InfoIcon from "phosphor-svelte/lib/InfoIcon";
	import SpinnerIcon from "phosphor-svelte/lib/SpinnerIcon";
	import WarningIcon from "phosphor-svelte/lib/WarningIcon";
	import XCircleIcon from "phosphor-svelte/lib/XCircleIcon";

	let { type }: { type?: string } = $props();
</script>

{#if type && ["success", "info", "warning", "error", "loading"].includes(type)}
	<span
		data-slot="toast-icon"
		class="shrink-0 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4"
	>
		{#if type === "success"}
			<CheckCircleIcon aria-hidden="true" />
		{:else if type === "info"}
			<InfoIcon aria-hidden="true" />
		{:else if type === "warning"}
			<WarningIcon aria-hidden="true" />
		{:else if type === "error"}
			<XCircleIcon class="text-destructive" aria-hidden="true" />
		{:else}
			<SpinnerIcon class="animate-spin" aria-hidden="true" />
		{/if}
	</span>
{/if}
