<script setup lang="ts">
import { PhFileText } from "@phosphor-icons/vue"
import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@oceanui/vue/attachment"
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
