<script lang="ts">
	import { cn, type WithElementRef } from "../../lib/utils.js";
	import type { HTMLInputAttributes, HTMLInputTypeAttribute } from "svelte/elements";

	type InputType = Exclude<HTMLInputTypeAttribute, "file">;

	type Props = WithElementRef<
		Omit<HTMLInputAttributes, "type"> &
			({ type: "file"; files?: FileList | null } | { type?: InputType; files?: undefined })
	>;

	let {
		ref = $bindable(null),
		value = $bindable(),
		type,
		files = $bindable(),
		class: className,
		"data-slot": dataSlot = "input",
		...restProps
	}: Props = $props();
</script>

{#if type === "file"}
	<input
		bind:this={ref}
		data-slot={dataSlot}
		class={cn(
			"w-full min-w-0 outline-none file:inline-flex file:border-0 file:bg-transparent file:text-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 bg-control border-border placeholder:text-placeholder h-9 rounded-lg border bg-clip-padding px-3 py-1 text-sm transition-colors file:h-7 file:text-sm file:font-medium focus-visible:border-focus/50 focus-visible:ring-[0.5px] focus-visible:ring-focus/50 disabled:bg-control disabled:text-placeholder aria-invalid:border-destructive aria-invalid:ring-destructive/50 md:text-sm",
			className
		)}
		type="file"
		bind:files
		bind:value
		{...restProps}
	/>
{:else}
	<input
		bind:this={ref}
		data-slot={dataSlot}
		class={cn(
			"w-full min-w-0 outline-none file:inline-flex file:border-0 file:bg-transparent file:text-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 bg-control border-border placeholder:text-placeholder h-9 rounded-lg border bg-clip-padding px-3 py-1 text-sm transition-colors file:h-7 file:text-sm file:font-medium focus-visible:border-focus/50 focus-visible:ring-[0.5px] focus-visible:ring-focus/50 disabled:bg-control disabled:text-placeholder aria-invalid:border-destructive aria-invalid:ring-destructive/50 md:text-sm",
			className
		)}
		{type}
		bind:value
		{...restProps}
	/>
{/if}
