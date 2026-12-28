# Code Block (Vue)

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

```vue
<script setup lang="ts">
import { PhFileTs } from "@phosphor-icons/vue"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
  CodeBlockToken,
  useHighlightedCode,
} from "@/components/ui/code-block"

const code = `export async function kirimFaktur(id: string) {
  const faktur = await db.faktur.cari(id)
  if (!faktur) throw new Error("Faktur tidak ditemukan")

  await email.kirim({
    ke: faktur.pelanggan.email,
    subjek: \`Faktur \${faktur.nomor}\`,
  })
}`
const lines = useHighlightedCode(code, "ts")
</script>

<template>
  <CodeBlock class="w-full max-w-lg">
    <CodeBlockHeader>
      <CodeBlockTitle>
        <PhFileTs />
        kirim-faktur.ts
      </CodeBlockTitle>
      <CodeBlockActions>
        <CodeBlockCopyButton :value="code" aria-label="Salin kode" />
      </CodeBlockActions>
    </CodeBlockHeader>
    <CodeBlockContent line-numbers>
      <CodeBlockLine v-for="(line, index) in lines" :key="index" :variant="index === 2 ? 'highlighted' : 'default'">
        <CodeBlockToken v-for="(token, i) in line" :key="i" :token="token" />
      </CodeBlockLine>
    </CodeBlockContent>
  </CodeBlock>
</template>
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
