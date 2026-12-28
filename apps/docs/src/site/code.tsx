/** The site's own code boxes, made of the Ocean UI Code Block. They are plain HTML: the script in Base.astro copies and switches. */
import type { CSSProperties } from "react"
import { CheckIcon, CopyIcon } from "@phosphor-icons/react"
import { codeToTokens } from "shiki"
import { Button } from "@oceanui/react/button"
import { CodeBlock, CodeBlockActions, CodeBlockContent, CodeBlockHeader, CodeBlockLine } from "@oceanui/react/code-block"
import { cn } from "@oceanui/react/lib/utils"

type Line = { content: string; style?: CSSProperties }[]

/** The same colors as useHighlightedCode, but worked out during the build. */
export async function highlight(code: string, lang: "tsx" | "vue" | "svelte" | "css"): Promise<Line[]> {
  const { tokens } = await codeToTokens(code, { lang, themes: { light: "github-light", dark: "github-dark" }, defaultColor: false })
  return tokens.map((line) => line.map(({ content, htmlStyle }) => ({ content, style: htmlStyle as CSSProperties })))
}

function CopyButton() {
  return (
    <Button variant="ghost" size="icon-sm" data-copy aria-label="Salin kode" className="group/copy">
      <CopyIcon className="group-data-copied/copy:hidden" />
      <CheckIcon className="text-success hidden group-data-copied/copy:block" />
    </Button>
  )
}

const Lines = ({ lines }: { lines: Line[] }) =>
  lines.map((line, index) => (
    <CodeBlockLine key={index}>
      {line.map(({ content, style }, index) => (
        <span key={index} style={style} className={style && "text-(--shiki-light) dark:text-(--shiki-dark)"}>
          {content}
        </span>
      ))}
    </CodeBlockLine>
  ))

export function Code({ lines, wrap }: { lines: Line[]; wrap?: boolean }) {
  return (
    <CodeBlock className="flex-row items-start text-[13px]">
      <CodeBlockContent wrap={wrap} className="flex-1 px-4 data-wrap:wrap-anywhere">
        <Lines lines={lines} />
      </CodeBlockContent>
      <div className="p-2">
        <CopyButton />
      </div>
    </CodeBlock>
  )
}

/** Only the code differs between frameworks, so this is where people choose one. The choice counts for every page. */
export function FrameworkCode({ codes, className }: { codes: { id: string; label: string; lines: Line[] }[]; className?: string }) {
  return (
    <CodeBlock className={cn("text-[13px]", className)}>
      <CodeBlockHeader>
        <div role="group" aria-label="Framework" data-frameworks className="flex gap-4 px-1">
          {codes.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              data-value={id}
              aria-pressed="false"
              className="hover:text-foreground focus-visible:ring-ring aria-pressed:text-foreground cursor-pointer rounded-sm text-[13px] outline-none focus-visible:ring-2"
            >
              {label}
            </button>
          ))}
        </div>
        <CodeBlockActions>
          <CopyButton />
        </CodeBlockActions>
      </CodeBlockHeader>
      {codes.map(({ id, lines }) => (
        <CodeBlockContent key={id} data-for={id} className="max-h-128 px-4">
          <Lines lines={lines} />
        </CodeBlockContent>
      ))}
    </CodeBlock>
  )
}
