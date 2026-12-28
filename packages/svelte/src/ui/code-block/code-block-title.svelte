<script lang="ts">
	import { cn, type WithElementRef } from "../../lib/utils.js";
	import type { HTMLAttributes } from "svelte/elements";

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();
</script>

<div
	bind:this={ref}
	data-slot="code-block-title"
	class={cn(
		"min-w-0 truncate [&_svg]:pointer-events-none [&_svg]:inline-block [&_svg]:align-middle text-foreground group-data-[variant=destructive]/code-block:text-destructive-text font-sans text-sm font-medium group-data-[size=sm]/code-block:text-xs *:[svg]:float-start *:[svg]:me-1.5 *:[svg]:h-lh *:[svg]:w-3.5",
		className
	)}
	{...restProps}
>
	{@render children?.()}
</div>
