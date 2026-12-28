<script lang="ts">
  import FileTextIcon from "phosphor-svelte/lib/FileTextIcon"
  import WarningCircleIcon from "phosphor-svelte/lib/WarningCircleIcon"
  import XIcon from "phosphor-svelte/lib/XIcon"
  import {
    Attachment,
    AttachmentAction,
    AttachmentActions,
    AttachmentContent,
    AttachmentDescription,
    AttachmentMedia,
    AttachmentTitle,
  } from "@oceanui/svelte/attachment"
  import { Spinner } from "@oceanui/svelte/spinner"
</script>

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
        <XIcon />
      </AttachmentAction>
    </AttachmentActions>
  </Attachment>
  <Attachment class="w-full">
    <AttachmentMedia>
      <FileTextIcon />
    </AttachmentMedia>
    <AttachmentContent>
      <AttachmentTitle>catatan-rapat.docx</AttachmentTitle>
      <AttachmentDescription>Dokumen, 12 KB</AttachmentDescription>
    </AttachmentContent>
    <AttachmentActions>
      <AttachmentAction aria-label="Hapus catatan-rapat.docx">
        <XIcon />
      </AttachmentAction>
    </AttachmentActions>
  </Attachment>
  <Attachment state="error" class="w-full">
    <AttachmentMedia>
      <WarningCircleIcon />
    </AttachmentMedia>
    <AttachmentContent>
      <AttachmentTitle>rekaman.mov</AttachmentTitle>
      <AttachmentDescription>Lebih besar dari batas 100 MB</AttachmentDescription>
    </AttachmentContent>
  </Attachment>
</div>
