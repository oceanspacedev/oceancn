/** The site's own code boxes, made of the oceancn/ui Code Block. They are plain HTML: the script in Base.astro copies and switches. */
import type { CSSProperties } from "react"
import { CheckIcon, CopyIcon } from "@phosphor-icons/react"
import { codeToTokens } from "shiki"
import { Button } from "@oceancn/react/button"
import { CodeBlock, CodeBlockActions, CodeBlockContent, CodeBlockHeader, CodeBlockLine } from "@oceancn/react/code-block"
import { cn } from "@oceancn/react/lib/utils"
import { Logo, type LogoName } from "./logos"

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

/** What is chosen here counts for every code box on every page. `name` is the attribute on <html> that holds it. */
function Choice({ name, label, options }: { name: "fw" | "pm"; label: string; options: { id: LogoName; label: string }[] }) {
  return (
    <CodeBlockHeader>
      <div role="group" aria-label={label} data-choice={name} className="no-scrollbar -my-1 flex min-w-0 gap-2.5 overflow-x-auto px-1 py-1 sm:gap-4">
        {options.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            data-value={id}
            aria-pressed="false"
            className="hover:text-foreground focus-visible:ring-ring aria-pressed:text-foreground flex shrink-0 cursor-pointer items-center gap-1.5 rounded-sm text-[13px] outline-none focus-visible:ring-2"
          >
            <Logo name={id} />
            {label}
          </button>
        ))}
      </div>
      <CodeBlockActions>
        <CopyButton />
      </CodeBlockActions>
    </CodeBlockHeader>
  )
}

/** What to give an AI, or type in the terminal in the words of each package manager. */
export function CommandCode({ commands }: { commands: { id: LogoName; label: string; code: string }[] }) {
  return (
    <CodeBlock className="text-[13px]">
      <Choice name="pm" label="Cara memasang" options={commands} />
      {commands.map(({ id, code }) => (
        <CodeBlockContent key={id} data-pm-for={id} wrap className="px-4 data-wrap:wrap-anywhere">
          <Lines lines={[[{ content: code }]]} />
        </CodeBlockContent>
      ))}
    </CodeBlock>
  )
}

/** Only the code differs between frameworks, so this is where people choose one. The choice counts for every page. */
export function FrameworkCode({ codes, className }: { codes: { id: LogoName; label: string; lines: Line[] }[]; className?: string }) {
  return (
    <CodeBlock className={cn("text-[13px]", className)}>
      <Choice name="fw" label="Framework" options={codes} />
      {codes.map(({ id, lines }) => (
        <CodeBlockContent key={id} data-for={id} className="max-h-128 px-4">
          <Lines lines={lines} />
        </CodeBlockContent>
      ))}
    </CodeBlock>
  )
}
