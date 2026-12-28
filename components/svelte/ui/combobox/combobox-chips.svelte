<script lang="ts">
	import type { HTMLAttributes } from "svelte/elements";
	import { cn } from "$lib/utils.js";
	import { useCombobox } from "./combobox-context.svelte.js";

	let { class: className, children, ...restProps }: HTMLAttributes<HTMLDivElement> = $props();

	const combobox = useCombobox();
</script>

<!-- A click anywhere in the box goes to the input, which handles the keyboard. -->
<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div
	bind:this={combobox.anchor}
	data-slot="combobox-chips"
	class={cn("cn-combobox-chips", className)}
	onclick={(event) => {
		if (event.target === event.currentTarget) event.currentTarget.querySelector("input")?.focus();
	}}
	{...restProps}
>
	{@render children?.()}
</div>
