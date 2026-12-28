<script lang="ts">
	import { Combobox as ComboboxPrimitive } from "bits-ui";
	import type { ComponentProps } from "svelte";
	import { cn, type WithoutChild, type WithoutChildrenOrChild } from "$lib/utils.js";
	import { useCombobox } from "./combobox-context.svelte.js";

	let {
		ref = $bindable(null),
		class: className,
		side = "bottom",
		sideOffset = 6,
		align = "start",
		portalProps,
		...restProps
	}: WithoutChild<ComboboxPrimitive.ContentProps> & {
		portalProps?: WithoutChildrenOrChild<ComponentProps<typeof ComboboxPrimitive.Portal>>;
	} = $props();

	const combobox = useCombobox();
</script>

<ComboboxPrimitive.Portal {...portalProps}>
	<ComboboxPrimitive.Content
		bind:ref
		{side}
		{sideOffset}
		{align}
		customAnchor={combobox.anchor}
		data-slot="combobox-content"
		data-empty={combobox.empty ? "" : undefined}
		class={cn(
			"cn-combobox-content cn-combobox-content-logical cn-menu-target cn-menu-translucent group/combobox-content relative isolate z-50 max-h-(--bits-combobox-content-available-height) w-(--bits-combobox-anchor-width) max-w-(--bits-combobox-content-available-width) origin-(--bits-combobox-content-transform-origin) outline-none",
			className
		)}
		{...restProps}
	/>
</ComboboxPrimitive.Portal>
