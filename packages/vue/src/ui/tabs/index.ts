import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export { default as Tabs } from "./Tabs.vue"
export { default as TabsContent } from "./TabsContent.vue"
export { default as TabsList } from "./TabsList.vue"
export { default as TabsTrigger } from "./TabsTrigger.vue"

export const tabsListVariants = cva(
  "group/tabs-list inline-flex w-fit items-center justify-center text-muted-foreground group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col rounded-lg p-0 group-data-horizontal/tabs:h-9 data-[variant=line]:rounded-none supports-[anchor-scope:all]:glide supports-[anchor-scope:all]:has-data-active:glide-on",
  {
    variants: {
      variant: {
        default: "bg-recessed ring-hairline/70 ring-1 [--glide:var(--card)] [--glide-radius:var(--radius)] [--glide-shadow:0_0_0_1px_var(--border),var(--shadow-sm)]",
        line: "border-hairline gap-4 border-b bg-transparent [--glide:var(--primary)] [--glide-radius:0px] group-data-horizontal/tabs:[--glide-inset:calc(anchor(bottom)-1px)_anchor(right)_calc(anchor(bottom)-1px)_anchor(left)] group-data-vertical/tabs:[--glide-inset:anchor(top)_calc(anchor(right)-4px)_anchor(bottom)_calc(anchor(right)+2px)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)

export type TabsListVariants = VariantProps<typeof tabsListVariants>
