import { createToastManager } from "reka-ui"

/** Shows toasts from anywhere: `toast.add({ title: "Saved" })`. Needs one `Toaster` in the app. */
export const toast = createToastManager()

export { default as Toaster } from "./Toaster.vue"
export { createToastManager, useToastManager } from "reka-ui"
