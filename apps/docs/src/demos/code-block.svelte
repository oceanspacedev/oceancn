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
  } from "@oceancn/svelte/code-block"
  import { useHighlightedCode } from "@oceancn/svelte/hooks/use-highlighted-code"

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
