<script lang="ts">
	import type { ComponentProps } from "svelte";
	import XIcon from "phosphor-svelte/lib/XIcon";
	import * as InputGroup from "../input-group/index.js";
	import { cn } from "../../lib/utils.js";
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
	class={cn(className)}
	onclick={() => {
		combobox.clear();
		combobox.anchor?.querySelector("input")?.focus();
	}}
	{...restProps}
>
	<XIcon class="pointer-events-none" />
</InputGroup.Button>
