<script lang="ts">
	import { ContextMenu as ContextMenuPrimitive } from "bits-ui";
	import CaretRightIcon from "phosphor-svelte/lib/CaretRightIcon";
	import { cn, type WithoutChild } from "../../lib/utils.js";

	let {
		ref = $bindable(null),
		class: className,
		inset,
		children,
		...restProps
	}: WithoutChild<ContextMenuPrimitive.SubTriggerProps> & {
		inset?: boolean;
	} = $props();
</script>

<ContextMenuPrimitive.SubTrigger
	bind:ref
	data-slot="context-menu-sub-trigger"
	data-inset={inset}
	class={cn(
		"flex cursor-default items-center outline-hidden select-none [&_svg]:pointer-events-none [&_svg]:shrink-0 gap-2 rounded-md px-2 py-1.5 text-sm focus:bg-accent focus:text-accent-foreground data-inset:pl-8 data-open:bg-accent data-open:text-accent-foreground [&_svg:not([class*=size-])]:size-4 supports-[anchor-scope:all]:data-highlighted:glide-to",
		className
	)}
	{...restProps}
>
	{@render children?.()}
	<CaretRightIcon class="ml-auto rtl:rotate-180" />
</ContextMenuPrimitive.SubTrigger>
