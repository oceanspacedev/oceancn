<script lang="ts">
	import { cn, type WithElementRef, type WithoutChildren } from "../../lib/utils.js";
	import type { HTMLTextareaAttributes } from "svelte/elements";

	let {
		ref = $bindable(null),
		value = $bindable(),
		class: className,
		"data-slot": dataSlot = "textarea",
		...restProps
	}: WithoutChildren<WithElementRef<HTMLTextareaAttributes>> = $props();
</script>

<textarea
	bind:this={ref}
	data-slot={dataSlot}
	class={cn(
		"flex field-sizing-content min-h-16 w-full outline-none disabled:cursor-not-allowed disabled:opacity-50 bg-control border-border placeholder:text-placeholder rounded-lg border bg-clip-padding px-3 py-2 text-sm transition-colors focus-visible:border-focus/50 focus-visible:ring-[0.5px] focus-visible:ring-focus/50 disabled:bg-control disabled:text-placeholder aria-invalid:border-destructive aria-invalid:ring-destructive/50 md:text-sm",
		className
	)}
	bind:value
	{...restProps}></textarea>
