<script lang="ts">
	import { Combobox as ComboboxPrimitive } from "bits-ui";
	import { cn } from "../../lib/utils.js";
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
	class={cn("overscroll-contain no-scrollbar max-h-80 scroll-py-1.5 overflow-y-auto p-1.5 data-empty:p-0 supports-[anchor-scope:all]:glide supports-[anchor-scope:all]:has-data-highlighted:glide-on", className)}
	{...restProps}
/>
