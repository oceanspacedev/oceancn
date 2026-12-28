<script lang="ts">
	import CaretUpDownIcon from "phosphor-svelte/lib/CaretUpDownIcon";
	import { cn, type WithElementRef } from "../../lib/utils.js";
	import type { HTMLSelectAttributes } from "svelte/elements";

	type NativeSelectProps = Omit<WithElementRef<HTMLSelectAttributes, HTMLSelectElement>, "size"> & {
		size?: "sm" | "default";
	};

	let {
		ref = $bindable(null),
		value = $bindable(),
		class: className,
		size = "default",
		children,
		...restProps
	}: NativeSelectProps = $props();
</script>

<div
	class={cn(
		"group/native-select relative w-fit has-[select:disabled]:opacity-50",
		className
	)}
	data-slot="native-select-wrapper"
	data-size={size}
>
	<select
		bind:value
		bind:this={ref}
		data-slot="native-select"
		data-size={size}
		class="outline-none disabled:pointer-events-none disabled:cursor-not-allowed bg-control border-border h-9 w-full min-w-0 cursor-pointer appearance-none rounded-lg border bg-clip-padding py-1 pr-8 pl-3 text-sm transition-colors select-none focus-visible:border-focus/50 focus-visible:ring-[0.5px] focus-visible:ring-focus/50 aria-invalid:border-destructive aria-invalid:ring-destructive/50 data-[size=sm]:h-6.5 data-[size=sm]:rounded-md data-[size=sm]:pl-2 data-[size=sm]:text-xs"
		{...restProps}
	>
		{@render children?.()}
	</select>
	<CaretUpDownIcon class="text-muted-foreground top-1/2 right-2.5 size-4 -translate-y-1/2 pointer-events-none absolute select-none" aria-hidden data-slot="native-select-icon" />
</div>
