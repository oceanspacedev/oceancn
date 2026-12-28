<script lang="ts">
	import { Combobox as ComboboxPrimitive } from "bits-ui";
	import type { ComponentProps } from "svelte";
	import { cn } from "../../lib/utils.js";

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: ComponentProps<typeof ComboboxPrimitive.Separator> = $props();
</script>

<ComboboxPrimitive.Separator
	bind:ref
	data-slot="combobox-separator"
	class={cn("bg-hairline -mx-1.5 my-1.5 h-px", className)}
	{...restProps}
/>
