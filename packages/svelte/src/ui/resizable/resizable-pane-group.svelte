<script lang="ts">
	import * as ResizablePrimitive from "paneforge";
	import { cn } from "../../lib/utils.js";

	let {
		ref = $bindable(null),
		this: paneGroup = $bindable(),
		orientation = "horizontal",
		direction = orientation,
		class: className,
		...restProps
	}: Omit<ResizablePrimitive.PaneGroupProps, "direction"> & {
		orientation?: "horizontal" | "vertical";
		direction?: "horizontal" | "vertical";
		this?: ResizablePrimitive.PaneGroup;
	} = $props();
</script>

<ResizablePrimitive.PaneGroup
	bind:ref
	bind:this={paneGroup}
	{direction}
	data-slot="resizable-pane-group"
	class={cn(
		"flex h-full w-full data-[direction=vertical]:flex-col",
		className
	)}
	{...restProps}
/>
