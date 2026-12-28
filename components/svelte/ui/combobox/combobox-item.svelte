<script lang="ts">
	import { Combobox as ComboboxPrimitive } from "bits-ui";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { cn, type WithoutChild } from "$lib/utils.js";
	import { useCombobox } from "./combobox-context.svelte.js";

	let {
		ref = $bindable(null),
		class: className,
		value,
		/** The text people search for, and what the input shows after a choice. */
		label = value,
		children: childrenProp,
		...restProps
	}: WithoutChild<ComboboxPrimitive.ItemProps> = $props();

	const combobox = useCombobox();
	$effect.pre(() => combobox.register(value, label));
</script>

{#if combobox.matches(label)}
	<ComboboxPrimitive.Item
		bind:ref
		{value}
		{label}
		data-slot="combobox-item"
		class={cn(
			"cn-combobox-item relative flex w-full cursor-default items-center outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
			className
		)}
		{...restProps}
	>
		{#snippet children({ selected, highlighted })}
			{#if childrenProp}
				{@render childrenProp({ selected, highlighted })}
			{:else}
				{label}
			{/if}
			{#if selected}
				<span class="cn-combobox-item-indicator">
					<IconPlaceholder
						lucide="CheckIcon"
						tabler="IconCheck"
						hugeicons="Tick02Icon"
						phosphor="CheckIcon"
						remixicon="RiCheckLine"
						class="cn-combobox-item-indicator-icon pointer-events-none"
					/>
				</span>
			{/if}
		{/snippet}
	</ComboboxPrimitive.Item>
{/if}
