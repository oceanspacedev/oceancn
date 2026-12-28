<script lang="ts" module>
	import { tv, type VariantProps } from "tailwind-variants";

	export const tabsListVariants = tv({
		base: "group/tabs-list inline-flex w-fit items-center justify-center text-muted-foreground group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col rounded-lg p-0 group-data-horizontal/tabs:h-9 data-[variant=line]:rounded-none supports-[anchor-scope:all]:glide supports-[anchor-scope:all]:has-data-active:glide-on",
		variants: {
			variant: {
				default: "bg-recessed ring-hairline/70 ring-1 [--glide:var(--card)] [--glide-radius:var(--radius)] [--glide-shadow:0_0_0_1px_var(--border),var(--shadow-sm)]",
				line: "border-hairline gap-4 border-b bg-transparent [--glide:var(--primary)] [--glide-radius:0px] group-data-horizontal/tabs:[--glide-inset:calc(anchor(bottom)-1px)_anchor(right)_calc(anchor(bottom)-1px)_anchor(left)] group-data-vertical/tabs:[--glide-inset:anchor(top)_calc(anchor(right)-4px)_anchor(bottom)_calc(anchor(right)+2px)]",
			},
		},
		defaultVariants: {
			variant: "default",
		},
	});

	export type TabsListVariant = VariantProps<typeof tabsListVariants>["variant"];
</script>

<script lang="ts">
	import { Tabs as TabsPrimitive } from "bits-ui";
	import { cn } from "../../lib/utils.js";

	let {
		ref = $bindable(null),
		variant = "default",
		class: className,
		...restProps
	}: TabsPrimitive.ListProps & {
		variant?: TabsListVariant;
	} = $props();
</script>

<TabsPrimitive.List
	bind:ref
	data-slot="tabs-list"
	data-variant={variant}
	class={cn(tabsListVariants({ variant }), className)}
	{...restProps}
/>
