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
} from "@oceanui/vue/attachment"
import { Spinner } from "@oceanui/vue/spinner"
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
