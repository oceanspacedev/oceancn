<script lang="ts">
	import { Accordion as AccordionPrimitive } from "bits-ui";
	import CaretDownIcon from "phosphor-svelte/lib/CaretDownIcon";
	import { cn, type WithoutChild } from "../../lib/utils.js";

	let {
		ref = $bindable(null),
		class: className,
		level = 3,
		children,
		...restProps
	}: WithoutChild<AccordionPrimitive.TriggerProps> & {
		level?: AccordionPrimitive.HeaderProps["level"];
	} = $props();
</script>

<AccordionPrimitive.Header {level} class="flex">
	<AccordionPrimitive.Trigger
		data-slot="accordion-trigger"
		bind:ref
		class={cn(
			"group/accordion-trigger relative flex flex-1 items-start justify-between border border-transparent transition-all outline-none disabled:pointer-events-none disabled:opacity-50 rounded-md py-3 text-left text-sm font-medium cursor-pointer hover:no-underline hover:text-foreground/80 focus-visible:ring-2 focus-visible:ring-ring **:data-[slot=accordion-trigger-icon]:ml-auto **:data-[slot=accordion-trigger-icon]:size-4 **:data-[slot=accordion-trigger-icon]:text-muted-foreground",
			className
		)}
		{...restProps}
	>
		{@render children?.()}
		<CaretDownIcon data-slot="accordion-trigger-icon" class="pointer-events-none shrink-0 transition-transform duration-250 ease-(--ease-smooth) group-aria-expanded/accordion-trigger:rotate-180" />
	</AccordionPrimitive.Trigger>
</AccordionPrimitive.Header>
