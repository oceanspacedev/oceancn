<script setup lang="ts">
import { PhInfo, PhWarningCircle } from "@phosphor-icons/vue"
import { Alert, AlertDescription, AlertTitle } from "@oceanui/vue/alert"
</script>

<template>
  <div class="grid w-full max-w-md gap-3">
    <Alert>
      <PhInfo />
      <AlertTitle>Versi baru tersedia</AlertTitle>
      <AlertDescription>Muat ulang halaman untuk memakai versi terbaru.</AlertDescription>
    </Alert>
    <Alert variant="destructive">
      <PhWarningCircle />
      <AlertTitle>Pembayaran gagal</AlertTitle>
      <AlertDescription>Periksa kartu Anda, lalu coba lagi.</AlertDescription>
    </Alert>
  </div>
</template>
