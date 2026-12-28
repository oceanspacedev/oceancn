"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { cn } from "../lib/utils"

import { CheckIcon, MinusIcon } from "@phosphor-icons/react"

function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer relative shrink-0 outline-none after:absolute after:-inset-x-3 after:-inset-y-2 disabled:cursor-not-allowed disabled:opacity-50 border-fill bg-card flex size-4 cursor-pointer items-center justify-center rounded-sm border transition-colors hover:border-focus/30 focus-visible:ring-2 focus-visible:ring-ring data-checked:border-contrast data-checked:bg-contrast data-checked:text-contrast-foreground data-indeterminate:border-contrast data-indeterminate:bg-contrast data-indeterminate:text-contrast-foreground data-[state=indeterminate]:border-contrast data-[state=indeterminate]:bg-contrast data-[state=indeterminate]:text-contrast-foreground aria-invalid:border-destructive group-has-disabled/field:opacity-50 dark:not-aria-invalid:aria-[checked=false]:border-border",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none [&>svg]:size-3 [&>svg]:[clip-path:inset(0)] [&>svg]:transition-[clip-path] [&>svg]:duration-250 [&>svg]:ease-(--ease-smooth) [&>svg]:starting:[clip-path:inset(0_100%_0_0)]"
      >
        <CheckIcon className="in-data-indeterminate:hidden" />
        <MinusIcon className="hidden in-data-indeterminate:block" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
