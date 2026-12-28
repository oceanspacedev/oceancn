<script lang="ts">
	import { NavigationMenu as NavigationMenuPrimitive } from "bits-ui";
	import { cn } from "../../lib/utils.js";

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: NavigationMenuPrimitive.ViewportProps = $props();
</script>

<div
	class={cn(
		"absolute start-0 top-full isolate z-50 flex justify-center"
	)}
>
	<NavigationMenuPrimitive.Viewport
		bind:ref
		data-slot="navigation-menu-viewport"
		class={cn(
			"origin-top-center relative w-full overflow-hidden mt-2 bg-popover text-popover-foreground data-open:animate-in data-closed:animate-out data-closed:zoom-out-90 data-open:zoom-in-90 ring-border rounded-lg shadow-lg ring-1 duration-150",
			"h-[calc(var(--bits-navigation-menu-viewport-height)+0.5rem)] md:w-[calc(var(--bits-navigation-menu-viewport-width)+0.5rem)]",
			className
		)}
		{...restProps}
	/>
</div>
