<script lang="ts">
	import { Select as SelectPrimitive } from "bits-ui";
	import CaretUpDownIcon from "phosphor-svelte/lib/CaretUpDownIcon";
	import { cn, type WithoutChild } from "../../lib/utils.js";

	let {
		ref = $bindable(null),
		class: className,
		children,
		size = "default",
		...restProps
	}: WithoutChild<SelectPrimitive.TriggerProps> & {
		size?: "sm" | "default";
	} = $props();
</script>

<SelectPrimitive.Trigger
	bind:ref
	data-slot="select-trigger"
	data-size={size}
	class={cn(
		"flex w-fit items-center justify-between whitespace-nowrap outline-none disabled:cursor-not-allowed disabled:opacity-50 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:items-center [&_svg]:pointer-events-none [&_svg]:shrink-0 bg-control border-border data-placeholder:text-placeholder cursor-pointer gap-1.5 rounded-lg border bg-clip-padding py-0 pr-2.5 pl-3 text-sm font-normal shadow-xs transition-colors select-none focus-visible:border-focus/50 focus-visible:ring-[0.5px] focus-visible:ring-focus/50 aria-invalid:border-destructive aria-invalid:ring-destructive/50 data-[size=default]:h-9 data-[size=sm]:h-6.5 data-[size=sm]:rounded-md data-[size=sm]:px-2 data-[size=sm]:text-xs *:data-[slot=select-value]:flex *:data-[slot=select-value]:gap-1.5 [&_svg:not([class*=size-])]:size-4",
		className
	)}
	{...restProps}
>
	{@render children?.()}
	<CaretUpDownIcon class="text-muted-foreground size-4 pointer-events-none" />
</SelectPrimitive.Trigger>
