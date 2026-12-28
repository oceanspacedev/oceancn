<script lang="ts">
	import { Combobox as ComboboxPrimitive } from "bits-ui";
	import type { Snippet } from "svelte";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import { cn } from "$lib/utils.js";
	import ComboboxClear from "./combobox-clear.svelte";
	import { useCombobox } from "./combobox-context.svelte.js";

	let {
		ref = $bindable(null),
		class: className,
		children,
		disabled = false,
		showTrigger = true,
		showClear = false,
		...restProps
	}: Omit<ComboboxPrimitive.InputProps, "child" | "children" | "defaultValue" | "clearOnDeselect"> & {
		showTrigger?: boolean;
		showClear?: boolean;
		children?: Snippet;
	} = $props();

	const combobox = useCombobox();
	const clearable = $derived(showClear && combobox.selected.length > 0);
</script>

<InputGroup.Root bind:ref={combobox.anchor} class={cn("cn-combobox-input w-auto", className)}>
	<ComboboxPrimitive.Input
		bind:ref
		onclick={() => combobox.open(true)}
		{...restProps}
		disabled={disabled || undefined}
	>
		{#snippet child({ props })}
			<InputGroup.Input
				{...props}
				data-slot="input-group-control"
				bind:value={() => combobox.inputValue, (text) => combobox.type(text)}
			/>
		{/snippet}
	</ComboboxPrimitive.Input>
	<InputGroup.Addon align="inline-end">
		{#if clearable}
			<ComboboxClear {disabled} />
		{:else if showTrigger}
			<ComboboxPrimitive.Trigger>
				{#snippet child({ props })}
					<InputGroup.Button
						{...props}
						size="icon-xs"
						variant="ghost"
						tabindex={-1}
						disabled={disabled || (props.disabled as boolean | undefined)}
						aria-label="Show options"
						data-slot="input-group-button"
						class="data-[state=open]:bg-transparent"
					>
						<IconPlaceholder
							lucide="ChevronDownIcon"
							tabler="IconChevronDown"
							hugeicons="ArrowDown01Icon"
							phosphor="CaretDownIcon"
							remixicon="RiArrowDownSLine"
							class="cn-combobox-trigger-icon pointer-events-none"
						/>
					</InputGroup.Button>
				{/snippet}
			</ComboboxPrimitive.Trigger>
		{/if}
	</InputGroup.Addon>
	{@render children?.()}
</InputGroup.Root>
