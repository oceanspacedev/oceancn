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
			"origin-top-center relative w-full overflow-hidden mt-2 bg-popover text-popover-foreground data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-98 data-open:zoom-in-96 ring-border rounded-lg shadow-lg ring-1 transition-[width,height] duration-200 ease-(--ease-smooth) data-closed:duration-150",
			"h-[calc(var(--bits-navigation-menu-viewport-height)+0.5rem)] md:w-[calc(var(--bits-navigation-menu-viewport-width)+0.5rem)]",
			className
		)}
		{...restProps}
	/>
</div>
