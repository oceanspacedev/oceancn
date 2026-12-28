<script lang="ts">
	import { Questionnaire as QuestionnairePrimitive } from "@shadcn-svelte/primitives/questionnaire";
	import { cn } from "../../lib/utils.js";

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: QuestionnairePrimitive.ErrorProps = $props();
</script>

<QuestionnairePrimitive.Error
	bind:ref
	data-slot="questionnaire-error"
	class={cn("text-destructive-text mt-2 text-[13px] animate-in fade-in-0 slide-in-from-top-1 duration-250 ease-(--ease-smooth)", className)}
	{...restProps}
/>
