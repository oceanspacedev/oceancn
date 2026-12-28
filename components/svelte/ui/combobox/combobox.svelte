<script lang="ts">
	import { Combobox as ComboboxPrimitive } from "bits-ui";
	import { untrack, type Snippet } from "svelte";
	import { ComboboxState, setCombobox, type ComboboxOption } from "./combobox-context.svelte.js";

	type Shared = {
		/** Every option. Only needed to show the label of a value that is set before the list opens. */
		items?: ComboboxOption[];
		open?: boolean;
		onOpenChange?: (open: boolean) => void;
		disabled?: boolean;
		required?: boolean;
		name?: string;
		loop?: boolean;
		children?: Snippet;
	};
	type Props = Shared &
		(
			| { type?: "single"; value?: string; onValueChange?: (value: string) => void }
			| { type: "multiple"; value?: string[]; onValueChange?: (value: string[]) => void }
		);

	let {
		type = "single",
		value = $bindable(),
		onValueChange,
		open = $bindable(false),
		onOpenChange,
		items = [],
		children,
		...restProps
	}: Props = $props();

	function setValue(next: string | string[]) {
		value = next;
		(onValueChange as ((value: string | string[]) => void) | undefined)?.(next);
	}
	function setOpen(next: boolean) {
		open = next;
		onOpenChange?.(next);
	}

	const combobox = setCombobox(
		new ComboboxState(
			() => ({
				value: value ?? (type === "multiple" ? [] : ""),
				open,
				items,
				multiple: type === "multiple",
			}),
			{ value: setValue, open: setOpen }
		)
	);

	// Also runs when the value is changed from outside.
	$effect.pre(() => {
		void combobox.selected.join("\n");
		if (!open) untrack(() => combobox.reset());
	});
</script>

{#if type === "multiple"}
	<ComboboxPrimitive.Root
		type="multiple"
		bind:value={
			() => combobox.selected,
			(next) => {
				setValue(next);
				combobox.query = "";
				combobox.inputValue = "";
			}
		}
		bind:open={() => open, setOpen}
		{items}
		{...restProps}
	>
		{@render children?.()}
	</ComboboxPrimitive.Root>
{:else}
	<ComboboxPrimitive.Root
		type="single"
		bind:value={() => combobox.selected[0] ?? "", setValue}
		bind:open={() => open, setOpen}
		onOpenChangeComplete={(isOpen) => {
			if (!isOpen) combobox.query = "";
		}}
		allowDeselect={false}
		{items}
		{...restProps}
	>
		{@render children?.()}
	</ComboboxPrimitive.Root>
{/if}
