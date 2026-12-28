<script setup lang="ts">
import type { ToastObject } from "reka-ui"
import { cn } from "cn"
import { ToastAction, ToastClose, ToastDescription, ToastRoot, ToastTitle, useToastManager } from "reka-ui"
import { IconPlaceholder } from "@/registry/bases/reka/components/icon-placeholder"
import { buttonVariants } from "@/registry/bases/reka/ui/button"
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
      'cn-toast group/toast pointer-events-auto absolute right-0 bottom-0 z-[calc(1000-var(--reka-toast-index))] w-full origin-bottom border bg-popover text-popover-foreground shadow-lg will-change-transform outline-none select-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50',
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
        <IconPlaceholder lucide="XIcon" tabler="IconX" hugeicons="Cancel01Icon" phosphor="XIcon" remixicon="RiCloseLine" aria-hidden="true" />
      </ToastClose>
    </div>
  </ToastRoot>
</template>
