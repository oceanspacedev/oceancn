<script setup lang="ts">
import { Button } from "@oceancn/vue/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@oceancn/vue/card"
</script>

<template>
  <Card class="w-full max-w-sm">
    <CardHeader>
      <CardTitle>Anggota tim</CardTitle>
      <CardDescription>8 orang punya akses.</CardDescription>
      <CardAction>
        <Button variant="secondary" size="sm">Undang</Button>
      </CardAction>
    </CardHeader>
    <CardContent>
      <p>Undangan berlaku selama 7 hari.</p>
    </CardContent>
  </Card>
</template>
