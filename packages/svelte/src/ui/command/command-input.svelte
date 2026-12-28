<script lang="ts">
	import { Command as CommandPrimitive } from "bits-ui";
	import * as InputGroup from "../input-group/index.js";
	import MagnifyingGlassIcon from "phosphor-svelte/lib/MagnifyingGlassIcon";
	import { cn } from "../../lib/utils.js";

	let {
		ref = $bindable(null),
		class: className,
		value = $bindable(""),
		...restProps
	}: CommandPrimitive.InputProps = $props();
</script>

<div data-slot="command-input-wrapper" class="border-hairline border-b p-0">
	<InputGroup.Root class="h-11! rounded-none! border-0! bg-transparent! px-1 shadow-none! ring-0!">
		<CommandPrimitive.Input
			{value}
			data-slot="command-input"
			class={cn(
				"outline-hidden disabled:cursor-not-allowed disabled:opacity-50 placeholder:text-placeholder h-5 w-full bg-transparent py-0 text-sm",
				className
			)}
			{...restProps}
		>
			{#snippet child({ props })}
				<InputGroup.Input {...props} bind:value bind:ref />
			{/snippet}
		</CommandPrimitive.Input>
		<InputGroup.Addon>
			<MagnifyingGlassIcon class="text-muted-foreground size-4 shrink-0" />
		</InputGroup.Addon>
	</InputGroup.Root>
</div>
