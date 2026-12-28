import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export { default as Badge } from "./Badge.vue"

export const badgeVariants = cva(
  "group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none gap-1 rounded-full border px-2 py-0.5 text-xs/4 font-medium transition-colors has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "border-transparent bg-contrast text-contrast-foreground [a]:hover:bg-contrast/85",
        secondary: "border-transparent bg-recessed text-foreground dark:bg-fill [a]:hover:bg-fill",
        destructive: "border-transparent bg-destructive-tint text-destructive-text [a]:hover:bg-destructive/20 focus-visible:ring-destructive/30",
        outline: "border-fill bg-card text-foreground [a]:hover:bg-accent",
        ghost: "border-transparent hover:bg-accent hover:text-accent-foreground",
        link: "border-transparent text-link underline-offset-[0.15em] hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)
export type BadgeVariants = VariantProps<typeof badgeVariants>
