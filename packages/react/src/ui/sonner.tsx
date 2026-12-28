"use client"

import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"

import { CheckCircleIcon, InfoIcon, SpinnerIcon, WarningIcon, XCircleIcon } from "@phosphor-icons/react"

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      icons={{
        success: (
          <CheckCircleIcon className="size-4" />
        ),
        info: (
          <InfoIcon className="size-4" />
        ),
        warning: (
          <WarningIcon className="size-4" />
        ),
        error: (
          <XCircleIcon className="size-4" />
        ),
        loading: (
          <SpinnerIcon className="size-4 animate-spin" />
        ),
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "var(--radius)",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast: "rounded-xl! border-border! bg-popover! text-popover-foreground! shadow-lg! data-[type=error]:border-destructive/40! data-[type=error]:text-destructive-text! data-[type=info]:border-info/40! data-[type=info]:text-info-text! data-[type=success]:border-success/40! data-[type=success]:text-success-text! data-[type=warning]:border-warning/40! data-[type=warning]:text-warning-text! **:data-description:text-muted-foreground! **:data-[slot=toast-title]:font-semibold [&:is([data-type=success],[data-type=info],[data-type=warning],[data-type=error])_:is([data-description],[data-icon],[data-slot=toast-description],[data-slot=toast-icon]>svg)]:text-current!",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
