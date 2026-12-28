<script lang="ts">
	import { Combobox as ComboboxPrimitive } from "bits-ui";
	import { cn } from "../../lib/utils.js";

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: ComboboxPrimitive.GroupProps = $props();
</script>

<ComboboxPrimitive.Group
	bind:ref
	data-slot="combobox-group"
	class={cn("not-has-data-[slot=combobox-item]:hidden not-first:border-hairline not-first:mt-1.5 not-first:border-t not-first:pt-1.5", className)}
	{...restProps}
/>
