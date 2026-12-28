<script lang="ts">
	import type { HTMLAttributes } from "svelte/elements";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { cn, type WithElementRef } from "$lib/utils.js";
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
		"cn-combobox-chip has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50",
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
			class="cn-combobox-chip-remove"
			onclick={() => {
				combobox.deselect(value);
				combobox.anchor?.querySelector("input")?.focus();
			}}
		>
			<IconPlaceholder
				lucide="XIcon"
				tabler="IconX"
				hugeicons="Cancel01Icon"
				phosphor="XIcon"
				remixicon="RiCloseLine"
				class="cn-combobox-chip-indicator-icon pointer-events-none"
			/>
		</Button>
	{/if}
</div>
