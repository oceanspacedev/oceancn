<script setup lang="ts">
import { PhWarningCircle } from "@phosphor-icons/vue"
import { Alert, AlertDescription, AlertTitle } from "@oceancn/vue/alert"
</script>

<template>
  <Alert variant="destructive" class="max-w-md">
    <PhWarningCircle />
    <AlertTitle>Pembayaran gagal</AlertTitle>
    <AlertDescription>Periksa kartu Anda, lalu coba lagi.</AlertDescription>
  </Alert>
</template>
