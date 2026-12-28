<script lang="ts" module>
	import { type VariantProps, tv } from "tailwind-variants";
	import { cn, type WithElementRef } from "../../lib/utils.js";
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from "svelte/elements";

	export const buttonVariants = tv({
		base: "group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cursor-pointer rounded-lg border text-sm font-medium transition duration-150 ease-(--ease-smooth) not-in-data-[slot=button-group]:active:not-aria-[haspopup]:scale-97 focus-visible:ring-2 focus-visible:ring-ring aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 [&_svg:not([class*=size-])]:size-4",
		variants: {
			variant: {
				default: "border-[color-mix(in_oklch,var(--primary),black_10%)] bg-primary bg-linear-to-b from-[color-mix(in_oklch,var(--primary),white_15%)] to-primary text-primary-foreground shadow-xs inset-shadow-[0_1px_0_0_color-mix(in_oklch,var(--primary),white_30%)] hover:from-[color-mix(in_oklch,var(--primary),white_30%)]",
				outline: "border-border bg-transparent bg-clip-padding text-foreground hover:border-focus/25 aria-expanded:border-focus/25",
				secondary: "border-border bg-secondary bg-clip-padding text-secondary-foreground shadow-xs hover:bg-accent aria-expanded:bg-accent",
				ghost: "border-transparent text-foreground hover:bg-accent aria-expanded:bg-accent",
				destructive: "border-[color-mix(in_oklch,var(--destructive),black_10%)] bg-destructive bg-linear-to-b from-[color-mix(in_oklch,var(--destructive),white_15%)] to-destructive text-destructive-foreground shadow-xs inset-shadow-[0_1px_0_0_color-mix(in_oklch,var(--destructive),white_30%)] hover:from-[color-mix(in_oklch,var(--destructive),white_30%)] focus-visible:ring-destructive",
				link: "border-transparent text-link underline decoration-current/35 underline-offset-[0.15em] hover:decoration-current",
			},
			size: {
				default: "h-9 gap-1.5 px-3 has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5",
				xs: "h-5 gap-1 rounded-sm px-1.5 text-xs has-data-[icon=inline-end]:pr-1 has-data-[icon=inline-start]:pl-1 [&_svg:not([class*=size-])]:size-3",
				sm: "h-6.5 gap-1 rounded-md px-2 text-xs has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*=size-])]:size-3.5",
				lg: "h-10 gap-2 px-4 has-data-[icon=inline-end]:pr-3.5 has-data-[icon=inline-start]:pl-3.5",
				icon: "size-9 not-in-data-[slot=button-group]:active:not-aria-[haspopup]:scale-94",
				"icon-xs": "size-5 rounded-sm [&_svg:not([class*=size-])]:size-3 not-in-data-[slot=button-group]:active:not-aria-[haspopup]:scale-94",
				"icon-sm": "size-6.5 rounded-md [&_svg:not([class*=size-])]:size-3.5 not-in-data-[slot=button-group]:active:not-aria-[haspopup]:scale-94",
				"icon-lg": "size-10 not-in-data-[slot=button-group]:active:not-aria-[haspopup]:scale-94",
			},
		},
		defaultVariants: {
			variant: "default",
			size: "default",
		},
	});

	export type ButtonVariant = VariantProps<typeof buttonVariants>["variant"];
	export type ButtonSize = VariantProps<typeof buttonVariants>["size"];

	export type ButtonProps = WithElementRef<HTMLButtonAttributes> &
		WithElementRef<HTMLAnchorAttributes> & {
			variant?: ButtonVariant;
			size?: ButtonSize;
		};
</script>

<script lang="ts">
	let {
		class: className,
		variant = "default",
		size = "default",
		ref = $bindable(null),
		href = undefined,
		type = "button",
		disabled,
		children,
		...restProps
	}: ButtonProps = $props();
</script>

{#if href}
	<a
		bind:this={ref}
		data-slot="button"
		class={cn(buttonVariants({ variant, size }), className)}
		href={disabled ? undefined : href}
		aria-disabled={disabled}
		role={disabled ? "link" : undefined}
		tabindex={disabled ? -1 : undefined}
		{...restProps}
	>
		{@render children?.()}
	</a>
{:else}
	<button
		bind:this={ref}
		data-slot="button"
		class={cn(buttonVariants({ variant, size }), className)}
		{type}
		{disabled}
		{...restProps}
	>
		{@render children?.()}
	</button>
{/if}
