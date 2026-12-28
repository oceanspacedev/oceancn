<script lang="ts">
	import { Combobox as ComboboxPrimitive } from "bits-ui";
	import CheckIcon from "phosphor-svelte/lib/CheckIcon";
	import { cn, type WithoutChild } from "../../lib/utils.js";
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
			"relative flex w-full items-center outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cursor-pointer gap-2 rounded-md py-1.5 pr-8 pl-2 text-sm data-highlighted:bg-accent data-highlighted:text-accent-foreground [&_svg:not([class*=size-])]:size-4 supports-[anchor-scope:all]:data-highlighted:glide-to",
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
				<span class="pointer-events-none absolute right-2 flex size-4 items-center justify-center">
					<CheckIcon class="pointer-events-none" />
				</span>
			{/if}
		{/snippet}
	</ComboboxPrimitive.Item>
{/if}
