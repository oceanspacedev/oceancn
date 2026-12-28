<script lang="ts">
	import * as Collapsible from "../collapsible/index.js";
	import { cn, type WithoutChild } from "../../lib/utils.js";
	import type { Collapsible as CollapsiblePrimitive } from "bits-ui";

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithoutChild<CollapsiblePrimitive.ContentProps> = $props();
</script>

<Collapsible.Content
	bind:ref
	data-slot="trace-collapsible-content"
	class="min-w-0"
	{...restProps}
>
	<div
		data-slot="trace-collapsible-content-inner"
		class={cn(
			"min-w-0 wrap-break-word text-muted-foreground border-hairline mt-2 mb-1 ml-[calc(--spacing(2)-1px)] border-l pr-1 pl-4 leading-relaxed",
			className
		)}
	>
		{@render children?.()}
	</div>
</Collapsible.Content>
