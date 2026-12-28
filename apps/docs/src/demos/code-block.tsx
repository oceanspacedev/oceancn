import { FileTsIcon } from "@phosphor-icons/react"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@oceanui/react/code-block"
import { useHighlightedCode } from "@oceanui/react/hooks/use-highlighted-code"

const code = `export async function kirimFaktur(id: string) {
  const faktur = await db.faktur.cari(id)
  if (!faktur) throw new Error("Faktur tidak ditemukan")

  await email.kirim({
    ke: faktur.pelanggan.email,
    subjek: \`Faktur \${faktur.nomor}\`,
  })
}`

export default function CodeBlockDemo() {
  const lines = useHighlightedCode(code, "ts")

  return (
    <CodeBlock className="w-full max-w-lg">
      <CodeBlockHeader>
        <CodeBlockTitle>
          <FileTsIcon />
          kirim-faktur.ts
        </CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={code} aria-label="Salin kode" />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent lineNumbers>
        {lines.map((line, index) => (
          <CodeBlockLine key={index} variant={index === 2 ? "highlighted" : "default"}>
            {line}
          </CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  )
}
