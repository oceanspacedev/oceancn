<script lang="ts">
	import type { HTMLAttributes } from "svelte/elements";
	import XIcon from "phosphor-svelte/lib/XIcon";
	import { Button } from "../button/index.js";
	import { cn, type WithElementRef } from "../../lib/utils.js";
	import { useCombobox } from "./combobox-context.svelte.js";

	let {
		ref = $bindable(null),
		value,
		showRemove = true,
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		value: string;
		showRemove?: boolean;
	} = $props();

	const combobox = useCombobox();
	const label = $derived(combobox.labelOf(value));
</script>

<div
	bind:this={ref}
	data-slot="combobox-chip"
	class={cn(
		"has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50 bg-elevated border-hairline text-foreground dark:bg-fill flex h-6 w-fit items-center justify-center gap-1 rounded-sm border px-1.5 text-[13px] whitespace-nowrap has-data-[slot=combobox-chip-remove]:pr-0.5 animate-in fade-in-0 zoom-in-90 duration-200 ease-(--ease-smooth)",
		className
	)}
	{...restProps}
>
	{#if children}
		{@render children()}
	{:else}
		{label}
	{/if}
	{#if showRemove}
		<Button
			variant="ghost"
			size="icon-xs"
			aria-label="Remove {label}"
			data-slot="combobox-chip-remove"
			class="text-muted-foreground inline-flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-sm hover:text-foreground [&_svg]:size-3!"
			onclick={() => {
				combobox.deselect(value);
				combobox.anchor?.querySelector("input")?.focus();
			}}
		>
			<XIcon class="pointer-events-none" />
		</Button>
	{/if}
</div>
