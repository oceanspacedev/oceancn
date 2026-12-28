<script lang="ts">
	import { Command as CommandPrimitive } from "bits-ui";
	import { cn } from "../../lib/utils.js";

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: CommandPrimitive.LinkItemProps = $props();
</script>


<CommandPrimitive.LinkItem
	bind:ref
	data-slot="command-item"
	class={cn(
		"group/command-item [&_svg]:pointer-events-none [&_svg]:shrink-0 data-highlighted:bg-fill data-selected:bg-fill data-highlighted:text-foreground data-selected:text-foreground relative flex cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 text-sm outline-hidden select-none [&_svg:not([class*=size-])]:size-4 supports-[anchor-scope:all]:data-highlighted:glide-to supports-[anchor-scope:all]:data-selected:glide-to",
		"data-disabled:pointer-events-none data-disabled:opacity-50",
		className
	)}
	{...restProps}
/>
