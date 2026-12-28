<script lang="ts">
  import FileTextIcon from "phosphor-svelte/lib/FileTextIcon"
  import {
    Attachment,
    AttachmentContent,
    AttachmentDescription,
    AttachmentMedia,
    AttachmentTitle,
  } from "@oceancn/svelte/attachment"
</script>

<div class="grid w-full max-w-sm gap-3">
  <Attachment size="sm">
    <AttachmentMedia>
      <FileTextIcon />
    </AttachmentMedia>
    <AttachmentContent>
      <AttachmentTitle>faktur-januari.pdf</AttachmentTitle>
      <AttachmentDescription>84 KB</AttachmentDescription>
    </AttachmentContent>
  </Attachment>
  <Attachment size="xs">
    <AttachmentMedia>
      <FileTextIcon />
    </AttachmentMedia>
    <AttachmentContent>
      <AttachmentTitle>catatan.txt</AttachmentTitle>
    </AttachmentContent>
  </Attachment>
</div>
