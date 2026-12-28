<script lang="ts">
	import { ContextMenu as ContextMenuPrimitive } from "bits-ui";
	import { cn } from "../../lib/utils.js";
	import type { WithoutChildrenOrChild } from "../../lib/utils.js";
	import ContextMenuPortal from "./context-menu-portal.svelte";
	import type { ComponentProps } from "svelte";

	let {
		ref = $bindable(null),
		portalProps,
		class: className,
		...restProps
	}: ContextMenuPrimitive.ContentProps & {
		portalProps?: WithoutChildrenOrChild<ComponentProps<typeof ContextMenuPortal>>;
	} = $props();
</script>

<ContextMenuPortal {...portalProps}>
	<ContextMenuPrimitive.Content
		bind:ref
		data-slot="context-menu-content"
		class={cn(
			"data-[side=inline-start]:slide-in-from-right-2 data-[side=inline-end]:slide-in-from-left-2 z-50 max-h-(--bits-context-menu-content-available-height) origin-(--bits-context-menu-content-transform-origin) overflow-x-hidden overflow-y-auto data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-98 data-open:zoom-in-96 data-[side=bottom]:slide-in-from-top-1 data-[side=left]:slide-in-from-right-1 data-[side=right]:slide-in-from-left-1 data-[side=top]:slide-in-from-bottom-1 ring-border bg-popover text-popover-foreground min-w-36 rounded-lg shadow-lg ring-1 transition-none duration-200 ease-(--ease-smooth) data-closed:duration-150 supports-[anchor-scope:all]:glide supports-[anchor-scope:all]:has-data-highlighted:glide-on w-auto p-1.5 has-[[data-variant=destructive][data-highlighted]]:[--glide:color-mix(in_oklab,var(--destructive)_5%,transparent)] dark:has-[[data-variant=destructive][data-highlighted]]:[--glide:color-mix(in_oklab,var(--destructive)_15%,transparent)]",
			className
		)}
		{...restProps}
	/>
</ContextMenuPortal>
