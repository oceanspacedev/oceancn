<script lang="ts">
	import { Combobox as ComboboxPrimitive } from "bits-ui";
	import { cn, type WithoutChild } from "../../lib/utils.js";
	import { useCombobox } from "./combobox-context.svelte.js";

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: WithoutChild<Omit<ComboboxPrimitive.InputProps, "defaultValue" | "clearOnDeselect">> = $props();

	const combobox = useCombobox();
</script>

<ComboboxPrimitive.Input
	bind:ref
	data-slot="combobox-chip-input"
	class={cn("min-w-16 flex-1 outline-none placeholder:text-placeholder bg-transparent", className)}
	onclick={() => combobox.open(true)}
	onkeydown={(event) => {
		const last = combobox.selected.at(-1);
		if (event.key === "Backspace" && !combobox.inputValue && last) combobox.deselect(last);
	}}
	{...restProps}
>
	{#snippet child({ props })}
		<input {...props} bind:value={() => combobox.inputValue, (text) => combobox.type(text)} />
	{/snippet}
</ComboboxPrimitive.Input>
