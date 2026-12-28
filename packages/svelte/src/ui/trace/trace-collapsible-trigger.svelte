<script lang="ts">
	import * as Collapsible from "../collapsible/index.js";
	import CaretRightIcon from "phosphor-svelte/lib/CaretRightIcon";
	import { cn, type WithoutChild } from "../../lib/utils.js";
	import TraceIcon from "./trace-icon.svelte";
	import type { Collapsible as CollapsiblePrimitive } from "bits-ui";

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithoutChild<CollapsiblePrimitive.TriggerProps> = $props();
</script>

<Collapsible.Trigger
	bind:ref
	data-slot="trace-collapsible-trigger"
	class={cn(
		"group/trace-collapsible-trigger flex w-fit max-w-full min-w-0 items-center text-left text-muted-foreground transition-colors outline-none hover:text-foreground has-[[data-status=error]]:text-destructive cursor-pointer gap-1 rounded-md focus-visible:ring-2 focus-visible:ring-ring",
		className
	)}
	{...restProps}
>
	{@render children?.()}
	<TraceIcon class="transition-transform group-aria-expanded/trace-collapsible-trigger:rotate-90">
		<CaretRightIcon />
	</TraceIcon>
</Collapsible.Trigger>
