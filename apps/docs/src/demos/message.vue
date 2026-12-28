<script setup lang="ts">
import { Avatar, AvatarFallback } from "@oceanui/vue/avatar"
import { Bubble, BubbleContent, BubbleGroup } from "@oceanui/vue/bubble"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageHeader,
} from "@oceanui/vue/message"
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-6">
    <Message align="end">
      <MessageAvatar>
        <Avatar>
          <AvatarFallback>AN</AvatarFallback>
        </Avatar>
      </MessageAvatar>
      <MessageContent>
        <Bubble>
          <BubbleContent>Bisa bantu cek pesanan nomor 1042?</BubbleContent>
        </Bubble>
        <MessageFooter>Terkirim</MessageFooter>
      </MessageContent>
    </Message>
    <Message>
      <MessageAvatar>
        <Avatar>
          <AvatarFallback>RA</AvatarFallback>
        </Avatar>
      </MessageAvatar>
      <MessageContent>
        <MessageHeader>Rina Ayu</MessageHeader>
        <BubbleGroup>
          <Bubble variant="muted">
            <BubbleContent>Tentu, sebentar ya.</BubbleContent>
          </Bubble>
          <Bubble variant="muted">
            <BubbleContent>Pesanannya sudah dikirim kemarin sore.</BubbleContent>
          </Bubble>
        </BubbleGroup>
      </MessageContent>
    </Message>
  </div>
</template>
