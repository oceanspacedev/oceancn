<script lang="ts">
	import { Questionnaire as QuestionnairePrimitive } from "@shadcn-svelte/primitives/questionnaire";
	import CheckIcon from "phosphor-svelte/lib/CheckIcon";
	import { cn } from "../../lib/utils.js";

	let {
		ref = $bindable(null),
		children,
		class: className,
		...restProps
	}: QuestionnairePrimitive.ChoiceProps = $props();
</script>

<QuestionnairePrimitive.Choice
	bind:ref
	data-slot="questionnaire-choice"
	class={cn(
		"group/questionnaire-choice relative flex min-h-11 cursor-pointer items-start text-start outline-none select-none bg-control border-border hover:border-focus/25 data-checked:border-focus/25 data-checked:bg-accent has-[>input:focus-visible]:ring-ring data-invalid:border-destructive gap-2.5 rounded-lg border px-3 py-2.5 text-sm transition-colors has-[>input:focus-visible]:ring-2",
		"data-disabled:pointer-events-none data-disabled:cursor-not-allowed data-disabled:opacity-50",
		className
	)}
	{...restProps}
>
	<QuestionnairePrimitive.ChoiceInput
		data-slot="questionnaire-choice-input"
		class="absolute inset-0 z-10 size-full cursor-pointer opacity-0"
	/>
	<span
		aria-hidden="true"
		data-slot="questionnaire-choice-indicator"
		class="pointer-events-none relative flex shrink-0 items-center justify-center border group-data-[type=radio]/questionnaire-choice:rounded-full border-fill bg-card group-data-checked/questionnaire-choice:border-contrast group-data-checked/questionnaire-choice:bg-contrast group-data-checked/questionnaire-choice:text-contrast-foreground dark:border-border size-4 translate-y-[--spacing(0.45)] rounded-sm group-has-data-[slot=questionnaire-choice-description]/questionnaire-choice:translate-y-0.5"
	>
		<span
			data-slot="questionnaire-choice-indicator-dot"
			class="hidden rounded-full group-data-[type=checkbox]/questionnaire-choice:hidden group-data-checked/questionnaire-choice:block bg-contrast-foreground size-2 transition-[scale] duration-200 ease-(--ease-smooth) starting:scale-0"
		></span>
		<CheckIcon data-slot="questionnaire-choice-indicator-check" class="hidden group-data-[type=radio]/questionnaire-choice:hidden group-data-checked/questionnaire-choice:block size-3 [clip-path:inset(0)] transition-[clip-path] duration-250 ease-(--ease-smooth) starting:[clip-path:inset(0_100%_0_0)]" />
	</span>
	<QuestionnairePrimitive.ChoiceLabel
		data-slot="questionnaire-choice-label"
		class="gap-0.5 flex min-w-0 flex-1 flex-col leading-snug"
	>
		{@render children?.()}
	</QuestionnairePrimitive.ChoiceLabel>
	<QuestionnairePrimitive.ChoiceShortcut
		data-slot="questionnaire-choice-shortcut"
		class="pointer-events-none ms-auto hidden shrink-0 group-data-[shortcut]/questionnaire-choice:inline-flex bg-control border-border text-muted-foreground size-5 translate-y-[--spacing(0.45)] items-center justify-center rounded-sm border text-xs leading-none font-medium group-has-data-[slot=questionnaire-choice-description]/questionnaire-choice:translate-y-0.5"
	/>
</QuestionnairePrimitive.Choice>
