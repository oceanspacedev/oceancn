# Attachment (Vue)

Berkas yang dilampirkan, beserta status unggahannya.

Pasang: `npx -y oceancn@latest add attachment`

```ts
import {
  Attachment,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentContent,
  AttachmentTitle,
  AttachmentDescription,
  AttachmentActions,
  AttachmentAction,
  AttachmentTrigger,
} from "@/components/ui/attachment"
```

## Contoh

```vue
<script setup lang="ts">
import { PhFileText, PhWarningCircle, PhX } from "@phosphor-icons/vue"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment"
import { Spinner } from "@/components/ui/spinner"
</script>

<template>
  <div class="grid w-full max-w-sm gap-3">
    <Attachment state="uploading" class="w-full">
      <AttachmentMedia>
        <Spinner aria-label="Mengunggah" />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>laporan-penjualan.pdf</AttachmentTitle>
        <AttachmentDescription>Mengunggah, 64%</AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction aria-label="Batalkan unggahan">
          <PhX />
        </AttachmentAction>
      </AttachmentActions>
    </Attachment>
    <Attachment class="w-full">
      <AttachmentMedia>
        <PhFileText />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>catatan-rapat.docx</AttachmentTitle>
        <AttachmentDescription>Dokumen, 12 KB</AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction aria-label="Hapus catatan-rapat.docx">
          <PhX />
        </AttachmentAction>
      </AttachmentActions>
    </Attachment>
    <Attachment state="error" class="w-full">
      <AttachmentMedia>
        <PhWarningCircle />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>rekaman.mov</AttachmentTitle>
        <AttachmentDescription>Lebih besar dari batas 100 MB</AttachmentDescription>
      </AttachmentContent>
    </Attachment>
  </div>
</template>
```

### Ukuran

```vue
<script setup lang="ts">
import { PhFileText } from "@phosphor-icons/vue"
import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment"
</script>

<template>
  <div class="grid w-full max-w-sm gap-3">
    <Attachment size="sm">
      <AttachmentMedia>
        <PhFileText />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>faktur-januari.pdf</AttachmentTitle>
        <AttachmentDescription>84 KB</AttachmentDescription>
      </AttachmentContent>
    </Attachment>
    <Attachment size="xs">
      <AttachmentMedia>
        <PhFileText />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>catatan.txt</AttachmentTitle>
      </AttachmentContent>
    </Attachment>
  </div>
</template>
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| Attachment | `size` | `"default" \| "sm" \| "xs"` | `default` | Ukuran |
| Attachment | `orientation` | `"horizontal" \| "vertical"` | `horizontal` | Arah susunan |
| Attachment | `state` | `"idle" \| "uploading" \| "processing" \| "error" \| "done"` | `done` | Status unggahan |
| AttachmentMedia | `variant` | `"icon" \| "image"` | `icon` | Gaya tampilan |
