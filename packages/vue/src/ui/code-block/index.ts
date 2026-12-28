import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export { default as CodeBlock } from "./CodeBlock.vue"
export { default as CodeBlockActions } from "./CodeBlockActions.vue"
export { default as CodeBlockContent } from "./CodeBlockContent.vue"
export { default as CodeBlockCopyButton } from "./CodeBlockCopyButton.vue"
export { default as CodeBlockFooter } from "./CodeBlockFooter.vue"
export { default as CodeBlockHeader } from "./CodeBlockHeader.vue"
export { default as CodeBlockLine } from "./CodeBlockLine.vue"
export { default as CodeBlockTitle } from "./CodeBlockTitle.vue"
export { default as CodeBlockToken } from "./CodeBlockToken.vue"
export { highlightCode, loadHighlighter } from "./highlighter"
export type { HighlightedToken } from "./highlighter"
export { useHighlightedCode } from "./useHighlightedCode"

export const codeBlockVariants = cva(
  "group/code-block relative flex w-full flex-col overflow-hidden bg-card min-w-0 rounded-lg text-sm has-[>[data-slot=code-block-content]:focus-visible]:ring-2 has-[>[data-slot=code-block-content]:focus-visible]:ring-ring data-[size=sm]:text-xs",
  {
    variants: {
      variant: {
        default: "border-border text-foreground border",
        destructive: "border-destructive/30 bg-destructive-tint text-destructive-text border",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)
export type CodeBlockVariants = VariantProps<typeof codeBlockVariants>

export const codeBlockLineVariants = cva(
  "-mx-3 px-3 in-data-numbered:gap-x-3 before:min-w-6 before:text-end before:text-muted-foreground after:start-1 after:text-muted-foreground group-data-[size=sm]/code-block:-mx-2.5 group-data-[size=sm]/code-block:px-2.5 relative block min-h-lh after:absolute after:top-0 after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']",
  {
    variants: {
      variant: {
        default: "",
        added: "bg-success-tint after:text-success-text after:content-['+']",
        removed: "bg-destructive-tint after:text-destructive-text after:content-['−']",
        highlighted: "bg-recessed dark:bg-fill",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)
export type CodeBlockLineVariants = VariantProps<typeof codeBlockLineVariants>
