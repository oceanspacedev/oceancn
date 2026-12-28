<script lang="ts">
	import type { HTMLAttributes } from "svelte/elements";
	import { cn } from "../../lib/utils.js";
	import { useCombobox } from "./combobox-context.svelte.js";

	let { class: className, children, ...restProps }: HTMLAttributes<HTMLDivElement> = $props();

	const combobox = useCombobox();
</script>

<!-- A click anywhere in the box goes to the input, which handles the keyboard. -->
<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div
	bind:this={combobox.anchor}
	data-slot="combobox-chips"
	class={cn("bg-control border-border flex min-h-9 flex-wrap items-center gap-1.5 rounded-lg border bg-clip-padding px-3 py-1 text-sm transition-colors focus-within:border-focus/50 focus-within:ring-[0.5px] focus-within:ring-focus/50 has-aria-invalid:border-destructive has-aria-invalid:ring-destructive/50 has-data-[slot=combobox-chip]:px-1.5 has-data-reka-collection-item:px-1.5", className)}
	onclick={(event) => {
		if (event.target === event.currentTarget) event.currentTarget.querySelector("input")?.focus();
	}}
	{...restProps}
>
	{@render children?.()}
</div>
