<script lang="ts" module>
	import { type VariantProps, tv } from "tailwind-variants";

	export const toggleVariants = tv({
		base: "group/toggle inline-flex items-center justify-center whitespace-nowrap outline-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cursor-pointer gap-1 rounded-lg text-sm font-medium transition duration-150 ease-(--ease-smooth) not-data-[spacing=0]:active:scale-97 hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-fill data-[state=on]:bg-fill [&_svg:not([class*=size-])]:size-4",
		variants: {
			variant: {
				default: "bg-transparent",
				outline: "border-border bg-control border bg-clip-padding shadow-xs hover:bg-accent",
			},
			size: {
				default: "h-9 min-w-9 px-2.5",
				sm: "h-6.5 min-w-6.5 rounded-md px-2 text-xs [&_svg:not([class*=size-])]:size-3.5",
				lg: "h-10 min-w-10 px-3",
			},
		},
		defaultVariants: {
			variant: "default",
			size: "default",
		},
	});

	export type ToggleVariant = VariantProps<typeof toggleVariants>["variant"];
	export type ToggleSize = VariantProps<typeof toggleVariants>["size"];
	export type ToggleVariants = VariantProps<typeof toggleVariants>;
</script>

<script lang="ts">
	import { Toggle as TogglePrimitive } from "bits-ui";
	import { cn } from "../../lib/utils.js";

	let {
		ref = $bindable(null),
		pressed = $bindable(false),
		class: className,
		size = "default",
		variant = "default",
		...restProps
	}: TogglePrimitive.RootProps & {
		variant?: ToggleVariant;
		size?: ToggleSize;
	} = $props();
</script>

<TogglePrimitive.Root
	bind:ref
	bind:pressed
	data-slot="toggle"
	class={cn(toggleVariants({ variant, size }), className)}
	{...restProps}
/>
