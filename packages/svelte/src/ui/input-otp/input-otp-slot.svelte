<script lang="ts">
	import { PinInput as InputOTPPrimitive } from "bits-ui";
	import { cn } from "../../lib/utils.js";

	let {
		ref = $bindable(null),
		cell,
		class: className,
		...restProps
	}: InputOTPPrimitive.CellProps = $props();
</script>

<InputOTPPrimitive.Cell
	{cell}
	bind:ref
	data-slot="input-otp-slot"
	class={cn(
		"relative flex items-center justify-center data-[active=true]:z-10 bg-control border-border size-9 border-y border-r text-sm transition-colors outline-none first:rounded-l-lg first:border-l last:rounded-r-lg aria-invalid:border-destructive data-[active=true]:border-focus/50 data-[active=true]:ring-1 data-[active=true]:ring-focus/50 data-[active=true]:aria-invalid:ring-destructive/50",
		className
	)}
	{...restProps}
>
	{#snippet child({ props })}
		<div {...props} data-active={cell.isActive}>
			{#if cell.char}
				{#key cell.char}
					<span class="animate-in fade-in-0 zoom-in-75 slide-in-from-bottom-1 blur-in-2 duration-250 ease-(--ease-smooth)">{cell.char}</span>
				{/key}
			{/if}
			{#if cell.hasFakeCaret}
				<div
					class="pointer-events-none absolute inset-0 flex items-center justify-center"
				>
					<div class="animate-caret-blink bg-foreground h-4 w-px duration-1000"></div>
				</div>
			{/if}
		</div>
	{/snippet}
</InputOTPPrimitive.Cell>
