<script lang="ts">
	import { Combobox as ComboboxPrimitive } from "bits-ui";
	import type { ComponentProps } from "svelte";
	import { cn, type WithoutChild, type WithoutChildrenOrChild } from "../../lib/utils.js";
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
			"data-[side=inline-start]:slide-in-from-right-2 data-[side=inline-end]:slide-in-from-left-2 group/combobox-content relative isolate z-50 max-h-(--bits-combobox-content-available-height) w-(--bits-combobox-anchor-width) max-w-(--bits-combobox-content-available-width) origin-(--bits-combobox-content-transform-origin) outline-none data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-98 data-open:zoom-in-96 data-[side=bottom]:slide-in-from-top-1 data-[side=left]:slide-in-from-right-1 data-[side=right]:slide-in-from-left-1 data-[side=top]:slide-in-from-bottom-1 ring-border bg-popover text-popover-foreground overflow-hidden rounded-lg shadow-lg ring-1 transition-none duration-200 ease-(--ease-smooth) data-closed:duration-150 *:data-[slot=input-group]:m-1.5 *:data-[slot=input-group]:mb-0 *:data-[slot=input-group]:shadow-none",
			className
		)}
		{...restProps}
	/>
</ComboboxPrimitive.Portal>
