<script lang="ts">
	import { Combobox as ComboboxPrimitive } from "bits-ui";
	import { cn } from "$lib/utils.js";
	import { useCombobox } from "./combobox-context.svelte.js";

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: ComboboxPrimitive.ViewportProps = $props();

	const combobox = useCombobox();
</script>

<ComboboxPrimitive.Viewport
	bind:ref
	data-slot="combobox-list"
	data-empty={combobox.empty ? "" : undefined}
	class={cn("cn-combobox-list overflow-y-auto overscroll-contain", className)}
	{...restProps}
/>
