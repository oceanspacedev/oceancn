import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export { default as Bubble } from "./Bubble.vue"
export { default as BubbleContent } from "./BubbleContent.vue"
export { default as BubbleGroup } from "./BubbleGroup.vue"
export { default as BubbleReactions } from "./BubbleReactions.vue"

export const bubbleVariants = cva(
  "gap-1 data-[align=end]:self-end max-w-[80%] data-[variant=ghost]:max-w-full group-data-[align=end]/message:self-end group/bubble relative flex w-fit min-w-0 flex-col",
  {
    variants: {
      variant: {
        default: "*:data-[slot=bubble-content]:bg-primary *:data-[slot=bubble-content]:text-primary-foreground [&>[data-slot=bubble-content]:is(button,a):hover]:bg-primary/80",
        secondary: "*:data-[slot=bubble-content]:border-border *:data-[slot=bubble-content]:bg-secondary *:data-[slot=bubble-content]:text-secondary-foreground *:data-[slot=bubble-content]:shadow-xs [&>[data-slot=bubble-content]:is(button,a):hover]:bg-accent",
        muted: "*:data-[slot=bubble-content]:bg-recessed dark:*:data-[slot=bubble-content]:bg-fill [&>[data-slot=bubble-content]:is(button,a):hover]:bg-fill",
        tinted: "*:data-[slot=bubble-content]:bg-info-tint *:data-[slot=bubble-content]:text-info-text [&>[data-slot=bubble-content]:is(button,a):hover]:bg-info/20",
        outline: "*:data-[slot=bubble-content]:border-border *:data-[slot=bubble-content]:bg-card [&>[data-slot=bubble-content]:is(button,a):hover]:border-focus/25",
        ghost: "*:data-[slot=bubble-content]:rounded-none *:data-[slot=bubble-content]:bg-transparent *:data-[slot=bubble-content]:p-0 [&>[data-slot=bubble-content]:is(button,a):hover]:bg-muted [&>[data-slot=bubble-content]:is(button,a):hover]:text-foreground dark:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-muted/50 border-none",
        destructive: "*:data-[slot=bubble-content]:bg-destructive-tint *:data-[slot=bubble-content]:text-destructive-text [&>[data-slot=bubble-content]:is(button,a):hover]:bg-destructive/20",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)
export type BubbleVariants = VariantProps<typeof bubbleVariants>

export const bubbleReactionsVariants = cva(
  "absolute z-10 flex w-fit items-center justify-center bg-control border-border ring-card shrink-0 gap-1 rounded-full border px-1.5 py-0.5 text-xs ring-2 has-[button]:p-0",
  {
    variants: {
      side: {
        top: "top-0 -translate-y-3/4",
        bottom: "bottom-0 translate-y-3/4",
      },
      align: {
        start: "left-3",
        end: "right-3",
      },
    },
    defaultVariants: {
      side: "bottom",
      align: "end",
    },
  },
)
export type BubbleReactionsVariants = VariantProps<typeof bubbleReactionsVariants>
