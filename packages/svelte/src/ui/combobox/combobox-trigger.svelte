<script lang="ts">
	import { Combobox as ComboboxPrimitive } from "bits-ui";
	import CaretDownIcon from "phosphor-svelte/lib/CaretDownIcon";
	import { cn } from "../../lib/utils.js";

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: ComboboxPrimitive.TriggerProps = $props();
</script>

<ComboboxPrimitive.Trigger
	bind:ref
	data-slot="combobox-trigger"
	class={cn("[&_svg:not([class*=size-])]:size-4", className)}
	{...restProps}
>
	{@render children?.()}
	<CaretDownIcon class="text-muted-foreground size-4 pointer-events-none" />
</ComboboxPrimitive.Trigger>
