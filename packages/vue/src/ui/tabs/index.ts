import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export { default as Tabs } from "./Tabs.vue"
export { default as TabsContent } from "./TabsContent.vue"
export { default as TabsList } from "./TabsList.vue"
export { default as TabsTrigger } from "./TabsTrigger.vue"

export const tabsListVariants = cva(
  "group/tabs-list inline-flex w-fit items-center justify-center text-muted-foreground group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col rounded-lg p-0 group-data-horizontal/tabs:h-9 data-[variant=line]:rounded-none",
  {
    variants: {
      variant: {
        default: "bg-recessed ring-hairline/70 ring-1",
        line: "border-hairline gap-4 border-b bg-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)

export type TabsListVariants = VariantProps<typeof tabsListVariants>
