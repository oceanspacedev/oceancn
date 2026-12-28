<script lang="ts">
	import { Menubar as MenubarPrimitive } from "bits-ui";
	import { cn } from "../../lib/utils.js";

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: MenubarPrimitive.TriggerProps = $props();
</script>

<MenubarPrimitive.Trigger
	bind:ref
	data-slot="menubar-trigger"
	class={cn("flex items-center outline-hidden select-none hover:bg-accent aria-expanded:bg-card h-full rounded-md px-2.5 py-0 text-sm font-medium aria-expanded:shadow-xs", className)}
	{...restProps}
/>
