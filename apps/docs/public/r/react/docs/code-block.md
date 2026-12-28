# Code Block (React)

Potongan kode dengan pewarnaan dan tombol salin.

Pasang: `npx -y oceancn@latest add code-block`

```ts
import {
  CodeBlock,
  CodeBlockHeader,
  CodeBlockTitle,
  CodeBlockActions,
  CodeBlockCopyButton,
  CodeBlockContent,
  CodeBlockLine,
  CodeBlockFooter,
} from "@/components/ui/code-block"
```

## Contoh

```tsx
import { FileTsIcon } from "@phosphor-icons/react"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/ui/code-block"
import { useHighlightedCode } from "@/hooks/use-highlighted-code"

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
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| CodeBlock | `variant` | `"default" \| "destructive"` | `default` | Gaya tampilan |
| CodeBlock | `size` | `"default" \| "sm"` | `default` | Ukuran |
| CodeBlockCopyButton | `value` | `string` |  |  |
| CodeBlockContent | `wrap` | `boolean` | `false` | Lipat baris yang panjang |
| CodeBlockContent | `lineNumbers` | `boolean` | `false` | Tampilkan nomor baris |
| CodeBlockContent | `startLine` | `number` | `1` | Nomor baris pertama |
| CodeBlockLine | `variant` | `"default" \| "added" \| "removed" \| "highlighted"` | `default` | Gaya tampilan |
