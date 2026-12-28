<script lang="ts">
	import { Questionnaire as QuestionnairePrimitive } from "@shadcn-svelte/primitives/questionnaire";
	import { cn } from "../../lib/utils.js";

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: QuestionnairePrimitive.InputProps = $props();
</script>

<div
	data-slot="questionnaire-input-wrapper"
	class="w-full group/questionnaire-input relative min-w-0"
>
	<QuestionnairePrimitive.Input
		bind:ref
		data-slot="questionnaire-input"
		class={cn(
			"min-h-11 w-full min-w-0 outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 sm:min-h-0 bg-control border-border placeholder:text-placeholder h-9 rounded-lg border bg-clip-padding px-3 py-1 text-sm transition-colors focus-visible:border-focus/50 focus-visible:ring-[0.5px] focus-visible:ring-focus/50 aria-invalid:border-destructive aria-invalid:ring-destructive/50 md:text-sm",
			"selection:bg-primary selection:text-primary-foreground placeholder:text-muted-foreground",
			className
		)}
		{...restProps}
	/>
</div>
