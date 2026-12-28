<script lang="ts">
	import { Command as CommandPrimitive } from "bits-ui";
	import { cn } from "../../lib/utils.js";

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: CommandPrimitive.ListProps = $props();
</script>

<CommandPrimitive.List
	bind:ref
	data-slot="command-list"
	class={cn("overflow-x-hidden overflow-y-auto no-scrollbar max-h-80 scroll-py-2 p-1 outline-none [--glide:var(--fill)] [--glide-radius:var(--radius)] supports-[anchor-scope:all]:glide supports-[anchor-scope:all]:has-data-highlighted:glide-on supports-[anchor-scope:all]:has-data-selected:glide-on", className)}
	{...restProps}
/>
