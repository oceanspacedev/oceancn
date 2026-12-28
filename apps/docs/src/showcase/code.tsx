import { FileCssIcon } from "@phosphor-icons/react"
import {
  CodeBlock, CodeBlockActions, CodeBlockContent, CodeBlockCopyButton, CodeBlockHeader, CodeBlockLine, CodeBlockTitle,
} from "@oceancn/react/code-block"
import { useHighlightedCode } from "@oceancn/react/hooks/use-highlighted-code"

const code = `:root {
  --radius: 0.5rem;
  --radius: 0.75rem;
  --primary: teal;
}`
const changes = ["default", "removed", "added", "default", "default"] as const

export function Theme() {
  const lines = useHighlightedCode(code, "css")

  return (
    <CodeBlock className="w-full max-w-80">
      <CodeBlockHeader>
        <CodeBlockTitle>
          <FileCssIcon />
          tema.css
        </CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={code} aria-label="Salin kode" />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent lineNumbers>
        {lines.map((line, index) => (
          <CodeBlockLine key={index} variant={changes[index]}>
            {line}
          </CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  )
}
