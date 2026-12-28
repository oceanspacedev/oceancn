<script lang="ts">
	import { Accordion as AccordionPrimitive } from "bits-ui";
	import { cn } from "../../lib/utils.js";

	let {
		ref = $bindable(null),
		value = $bindable(),
		type = "single",
		class: className,
		...restProps
	}: AccordionPrimitive.RootProps | (Omit<Extract<AccordionPrimitive.RootProps, { type: "single" }>, "type"> & { type?: undefined }) = $props();
</script>

<AccordionPrimitive.Root
	bind:ref
	bind:value={value as never}
	type={type as never}
	data-slot="accordion"
	class={cn("flex w-full flex-col", className)}
	{...restProps}
/>
