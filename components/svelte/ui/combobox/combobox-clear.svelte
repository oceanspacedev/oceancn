<script lang="ts">
	import type { ComponentProps } from "svelte";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import { cn } from "$lib/utils.js";
	import { useCombobox } from "./combobox-context.svelte.js";

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: ComponentProps<typeof InputGroup.Button> = $props();

	const combobox = useCombobox();
</script>

<InputGroup.Button
	bind:ref
	variant="ghost"
	size="icon-xs"
	aria-label="Clear"
	data-slot="combobox-clear"
	class={cn("cn-combobox-clear", className)}
	onclick={() => {
		combobox.clear();
		combobox.anchor?.querySelector("input")?.focus();
	}}
	{...restProps}
>
	<IconPlaceholder
		lucide="XIcon"
		tabler="IconX"
		hugeicons="Cancel01Icon"
		phosphor="XIcon"
		remixicon="RiCloseLine"
		class="cn-combobox-clear-icon pointer-events-none"
	/>
</InputGroup.Button>
