<script lang="ts" module>
	import { tv } from "tailwind-variants";
	import { cn } from "../../lib/utils.js";

	export const navigationMenuTriggerStyle = tv({
		base: "group/navigation-menu-trigger inline-flex w-max items-center justify-center outline-none disabled:pointer-events-none h-9 cursor-pointer rounded-lg bg-transparent px-3 text-sm font-medium transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 data-open:bg-accent data-popup-open:bg-accent",
	});
</script>

<script lang="ts">
	import { NavigationMenu as NavigationMenuPrimitive } from "bits-ui";
	import CaretDownIcon from "phosphor-svelte/lib/CaretDownIcon";
	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: NavigationMenuPrimitive.TriggerProps = $props();
</script>

<NavigationMenuPrimitive.Trigger
	bind:ref
	data-slot="navigation-menu-trigger"
	class={cn(navigationMenuTriggerStyle(), "group", className)}
	{...restProps}
>
	{@render children?.()}
	<CaretDownIcon class="text-muted-foreground relative top-px ml-1.5 size-3 transition duration-250 ease-(--ease-smooth) group-data-open/navigation-menu-trigger:rotate-180 group-data-popup-open/navigation-menu-trigger:rotate-180" aria-hidden="true" />
</NavigationMenuPrimitive.Trigger>
