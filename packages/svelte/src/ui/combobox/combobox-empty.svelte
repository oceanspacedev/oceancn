<script lang="ts">
	import type { HTMLAttributes } from "svelte/elements";
	import { cn, type WithElementRef } from "../../lib/utils.js";

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();
</script>

<div
	bind:this={ref}
	role="status"
	data-slot="combobox-empty"
	class={cn("text-muted-foreground hidden w-full justify-center px-4 py-3 text-center text-[13px] group-data-empty/combobox-content:flex", className)}
	{...restProps}
>
	{@render children?.()}
</div>
