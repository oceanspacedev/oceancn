# Code Block (Svelte)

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

```svelte
<script lang="ts">
  import FileTsIcon from "phosphor-svelte/lib/FileTsIcon"
  import {
    CodeBlock,
    CodeBlockActions,
    CodeBlockContent,
    CodeBlockCopyButton,
    CodeBlockHeader,
    CodeBlockLine,
    CodeBlockTitle,
  } from "@/components/ui/code-block"
  import { useHighlightedCode } from "@/hooks/use-highlighted-code.svelte.js"

  const code = `export async function kirimFaktur(id: string) {
  const faktur = await db.faktur.cari(id)
  if (!faktur) throw new Error("Faktur tidak ditemukan")

  await email.kirim({
    ke: faktur.pelanggan.email,
    subjek: \`Faktur \${faktur.nomor}\`,
  })
}`
  const lines = useHighlightedCode(
    () => code,
    () => "ts",
  )
</script>

<CodeBlock class="w-full max-w-lg">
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
    {#each lines.current as line, index (index)}
      <CodeBlockLine code={line} variant={index === 2 ? "highlighted" : "default"} />
    {/each}
  </CodeBlockContent>
</CodeBlock>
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
