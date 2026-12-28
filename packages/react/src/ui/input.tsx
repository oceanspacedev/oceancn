import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "../lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "w-full min-w-0 outline-none file:inline-flex file:border-0 file:bg-transparent file:text-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 bg-control border-border placeholder:text-placeholder h-9 rounded-lg border bg-clip-padding px-3 py-1 text-sm transition-colors file:h-7 file:text-sm file:font-medium focus-visible:border-focus/50 focus-visible:ring-[0.5px] focus-visible:ring-focus/50 disabled:bg-control disabled:text-placeholder aria-invalid:border-destructive aria-invalid:ring-destructive/50 md:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Input }
