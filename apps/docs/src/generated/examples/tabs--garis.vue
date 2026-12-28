<script setup lang="ts">
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@oceanui/vue/tabs"
</script>

<template>
  <Tabs default-value="umum" class="w-full max-w-md">
    <TabsList variant="line">
      <TabsTrigger value="umum">Umum</TabsTrigger>
      <TabsTrigger value="tagihan">Tagihan</TabsTrigger>
      <TabsTrigger value="anggota" disabled>Anggota</TabsTrigger>
    </TabsList>
    <TabsContent value="umum">Nama, logo dan zona waktu.</TabsContent>
    <TabsContent value="tagihan">Metode pembayaran dan faktur.</TabsContent>
  </Tabs>
</template>
