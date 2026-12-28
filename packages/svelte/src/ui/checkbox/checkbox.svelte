<script lang="ts">
	import { Checkbox as CheckboxPrimitive } from "bits-ui";
	import CheckIcon from "phosphor-svelte/lib/CheckIcon";
	import MinusIcon from "phosphor-svelte/lib/MinusIcon";
	import { cn, type WithoutChildrenOrChild } from "../../lib/utils.js";

	let {
		ref = $bindable(null),
		checked = $bindable(false),
		indeterminate = $bindable(false),
		class: className,
		...restProps
	}: WithoutChildrenOrChild<CheckboxPrimitive.RootProps> = $props();
</script>

<CheckboxPrimitive.Root
	bind:ref
	data-slot="checkbox"
	class={cn(
		"peer relative shrink-0 outline-none after:absolute after:-inset-x-3 after:-inset-y-2 disabled:cursor-not-allowed disabled:opacity-50 border-fill bg-card flex size-4 cursor-pointer items-center justify-center rounded-sm border transition-colors hover:border-focus/30 focus-visible:ring-2 focus-visible:ring-ring data-checked:border-contrast data-checked:bg-contrast data-checked:text-contrast-foreground data-indeterminate:border-contrast data-indeterminate:bg-contrast data-indeterminate:text-contrast-foreground data-[state=indeterminate]:border-contrast data-[state=indeterminate]:bg-contrast data-[state=indeterminate]:text-contrast-foreground aria-invalid:border-destructive group-has-disabled/field:opacity-50 dark:not-aria-invalid:aria-[checked=false]:border-border",
		className
	)}
	bind:checked
	bind:indeterminate
	{...restProps}
>
	{#snippet children({ checked, indeterminate })}
		<div
			data-slot="checkbox-indicator"
			class="grid place-content-center text-current transition-none [&>svg]:size-3 [&>svg]:[clip-path:inset(0)] [&>svg]:transition-[clip-path] [&>svg]:duration-250 [&>svg]:ease-(--ease-smooth) [&>svg]:starting:[clip-path:inset(0_100%_0_0)]"
		>
			{#if indeterminate}
				<MinusIcon />
			{:else if checked}
				<CheckIcon />
			{/if}
		</div>
	{/snippet}
</CheckboxPrimitive.Root>
