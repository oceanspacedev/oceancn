<script lang="ts">
	import { Tooltip as TooltipPrimitive } from "bits-ui";
	import { cn } from "../../lib/utils.js";
	import type { WithoutChildrenOrChild } from "../../lib/utils.js";
	import TooltipPortal from "./tooltip-portal.svelte";
	import type { ComponentProps } from "svelte";

	let {
		ref = $bindable(null),
		class: className,
		sideOffset = 4,
		side = "top",
		children,
		arrowClasses,
		portalProps,
		...restProps
	}: TooltipPrimitive.ContentProps & {
		arrowClasses?: string;
		portalProps?: WithoutChildrenOrChild<ComponentProps<typeof TooltipPortal>>;
	} = $props();
</script>

<TooltipPortal {...portalProps}>
	<TooltipPrimitive.Content
		bind:ref
		data-slot="tooltip-content"
		{sideOffset}
		{side}
		class={cn(
			"z-50 w-fit max-w-xs origin-(--bits-tooltip-content-transform-origin) data-open:animate-in data-open:fade-in-0 data-open:zoom-in-90 data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 data-[state=delayed-open]:zoom-in-90 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-90 bg-popover text-popover-foreground ring-border inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[13px] shadow-md ring-1 duration-150 has-data-[slot=kbd]:pr-1.5",
			className
		)}
		{...restProps}
	>
		{@render children?.()}
		<TooltipPrimitive.Arrow>
			{#snippet child({ props })}
				<!-- Like Radix: the wrapper takes the popper transforms, only the inner square rotates. -->
				<div {...props}>
					<div
						class={cn(
							"z-50 translate-y-[calc(-50%_-_2px)] bg-foreground fill-foreground hidden!",
							arrowClasses
						)}
						data-side={props["data-side"]}
					></div>
				</div>
			{/snippet}
		</TooltipPrimitive.Arrow>
	</TooltipPrimitive.Content>
</TooltipPortal>
