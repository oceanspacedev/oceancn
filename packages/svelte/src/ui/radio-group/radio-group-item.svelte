<script lang="ts">
	import { RadioGroup as RadioGroupPrimitive } from "bits-ui";
	import CircleIcon from "phosphor-svelte/lib/CircleIcon";
	import { cn, type WithoutChildrenOrChild } from "../../lib/utils.js";

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: WithoutChildrenOrChild<RadioGroupPrimitive.ItemProps> = $props();
</script>

<RadioGroupPrimitive.Item
	bind:ref
	data-slot="radio-group-item"
	class={cn(
		"group/radio-group-item peer relative aspect-square shrink-0 border outline-none after:absolute after:-inset-x-3 after:-inset-y-2 disabled:cursor-not-allowed disabled:opacity-50 border-fill bg-card flex size-4 cursor-pointer rounded-full transition-colors hover:border-focus/30 focus-visible:ring-2 focus-visible:ring-ring data-checked:border-contrast data-checked:bg-contrast data-checked:text-contrast-foreground aria-invalid:border-destructive dark:not-aria-invalid:not-aria-checked:border-border",
		className
	)}
	{...restProps}
>
	{#snippet children({ checked })}
		<div data-slot="radio-group-indicator" class="absolute inset-0 flex items-center justify-center">
			{#if checked}
				<CircleIcon class="bg-contrast-foreground absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-[scale] duration-200 ease-(--ease-smooth) starting:scale-0" />
			{/if}
		</div>
	{/snippet}
</RadioGroupPrimitive.Item>
