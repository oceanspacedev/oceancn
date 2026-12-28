<script setup lang="ts">
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@oceancn/vue/card"
</script>

<template>
  <Card size="sm" class="w-full max-w-xs">
    <CardHeader>
      <CardTitle>Pesanan hari ini</CardTitle>
      <CardDescription>Naik 12% dari kemarin.</CardDescription>
    </CardHeader>
    <CardContent>
      <p class="text-2xl font-semibold tabular-nums">128</p>
    </CardContent>
  </Card>
</template>
