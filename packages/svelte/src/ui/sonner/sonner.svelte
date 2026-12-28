<script lang="ts">
	import { mode } from "mode-watcher";
	import { Toaster as Sonner, type ToasterProps as SonnerProps } from "svelte-sonner";
	import CheckCircleIcon from "phosphor-svelte/lib/CheckCircleIcon";
	import InfoIcon from "phosphor-svelte/lib/InfoIcon";
	import SpinnerIcon from "phosphor-svelte/lib/SpinnerIcon";
	import WarningIcon from "phosphor-svelte/lib/WarningIcon";
	import XCircleIcon from "phosphor-svelte/lib/XCircleIcon";

	let { ...restProps }: SonnerProps = $props();
</script>

<Sonner
	theme={mode.current}
	class="toaster group"
	style="--normal-bg: var(--color-popover); --normal-text: var(--color-popover-foreground); --normal-border: var(--color-border);"
	toastOptions={{
		classes: {
			toast: "rounded-xl! border-border! bg-popover! text-popover-foreground! shadow-lg! data-[type=error]:border-destructive/40! data-[type=error]:text-destructive-text! data-[type=info]:border-info/40! data-[type=info]:text-info-text! data-[type=success]:border-success/40! data-[type=success]:text-success-text! data-[type=warning]:border-warning/40! data-[type=warning]:text-warning-text! **:data-description:text-muted-foreground! **:data-[slot=toast-title]:font-semibold [&:is([data-type=success],[data-type=info],[data-type=warning],[data-type=error])_:is([data-description],[data-icon],[data-slot=toast-description],[data-slot=toast-icon]>svg)]:text-current!",
		},
	}}
	{...restProps}
>
	{#snippet loadingIcon()}
		<SpinnerIcon class="size-4 animate-spin" />
	{/snippet}
	{#snippet successIcon()}
		<CheckCircleIcon class="size-4" />
	{/snippet}
	{#snippet errorIcon()}
		<XCircleIcon class="size-4" />
	{/snippet}
	{#snippet infoIcon()}
		<InfoIcon class="size-4" />
	{/snippet}
	{#snippet warningIcon()}
		<WarningIcon class="size-4" />
	{/snippet}
</Sonner>
