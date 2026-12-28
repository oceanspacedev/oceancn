<script setup lang="ts">
import type { ToastObject } from "reka-ui"
import { cn } from "../../lib/utils"
import { ToastAction, ToastClose, ToastDescription, ToastRoot, ToastTitle, useToastManager } from "reka-ui"
import { PhX } from "@phosphor-icons/vue"
import { buttonVariants } from "../button"
import ToastIcon from "./ToastIcon.vue"

const { toasts } = useToastManager()

const isBehind = (item: ToastObject) => toasts.value.find(toast => toast.open) !== item
</script>

<template>
  <ToastRoot
    v-for="item in toasts"
    :key="item.id"
    :toast="item"
    data-slot="toast"
    :data-type="item.status"
    :class="cn(
      'group/toast pointer-events-auto absolute right-0 bottom-0 z-[calc(1000-var(--reka-toast-index))] w-full origin-bottom border bg-popover text-popover-foreground shadow-lg will-change-transform outline-none select-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 rounded-xl! border-border! bg-popover! text-popover-foreground! shadow-lg! data-[type=error]:border-destructive/40! data-[type=error]:text-destructive-text! data-[type=info]:border-info/40! data-[type=info]:text-info-text! data-[type=success]:border-success/40! data-[type=success]:text-success-text! data-[type=warning]:border-warning/40! data-[type=warning]:text-warning-text! **:data-description:text-muted-foreground! **:data-[slot=toast-title]:font-semibold [&:is([data-type=success],[data-type=info],[data-type=warning],[data-type=error])_:is([data-description],[data-icon],[data-slot=toast-description],[data-slot=toast-icon]>svg)]:text-current!',
      '[--gap:0.75rem] [--height:var(--reka-toast-frontmost-height,var(--reka-toast-height))] [--offset-y:calc(var(--reka-toast-offset-y)*-1+calc(var(--reka-toast-index)*var(--gap)*-1))] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--reka-toast-index)*0.1)))] [--shrink:calc(1-var(--scale))]',
      'h-(--height) [transform:translateX(var(--reka-toast-swipe-move-x,0))_translateY(calc(0px-(var(--reka-toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] [transition:transform_500ms_cubic-bezier(0.22,1,0.36,1),opacity_500ms,height_150ms] data-[swipe=move]:transition-none',
      'after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-[\'\']',
      'data-expanded:h-(--reka-toast-height) data-expanded:[transform:translateX(var(--reka-toast-swipe-move-x,0))_translateY(var(--offset-y))]',
      'data-limited:opacity-0',
      'data-[state=open]:animate-in data-[state=open]:slide-in-from-bottom-[150%] data-[state=open]:duration-500 data-[state=open]:ease-[cubic-bezier(0.22,1,0.36,1)]',
      'data-[state=closed]:animate-out data-[state=closed]:slide-out-to-bottom-[150%] data-[state=closed]:duration-300 data-[swipe=end]:slide-out-to-bottom-0 data-[swipe=end]:slide-out-to-right-[150%]',
    )"
  >
    <div
      data-slot="toast-content"
      :data-behind="isBehind(item) ? '' : undefined"
      class="flex h-full items-center gap-3 overflow-hidden p-4 transition-opacity duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] data-behind:opacity-0 group-data-expanded/toast:opacity-100"
    >
      <ToastIcon :type="item.status" />
      <div class="flex min-w-0 flex-1 flex-col gap-1">
        <ToastTitle data-slot="toast-title" class="text-sm font-medium" />
        <ToastDescription data-slot="toast-description" class="text-sm text-muted-foreground" />
      </div>
      <ToastAction
        data-slot="toast-action"
        :class="cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'shrink-0')"
      />
      <ToastClose
        data-slot="toast-close"
        aria-label="Close toast"
        :class="cn(buttonVariants({ variant: 'ghost', size: 'icon-sm' }), 'relative shrink-0 text-muted-foreground after:absolute after:-inset-2 after:content-[\'\'] hover:text-foreground')"
      >
        <PhX aria-hidden="true" />
      </ToastClose>
    </div>
  </ToastRoot>
</template>
