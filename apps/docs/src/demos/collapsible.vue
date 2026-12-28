<script setup lang="ts">
import { Button } from "@oceancn/vue/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@oceancn/vue/collapsible"
</script>

<template>
  <Collapsible default-open class="w-full max-w-sm">
    <CollapsibleTrigger as-child>
      <Button variant="secondary">Lihat rincian biaya</Button>
    </CollapsibleTrigger>
    <CollapsibleContent>
      <dl class="mt-3 grid grid-cols-[1fr_auto] gap-y-2 text-sm">
        <dt class="text-muted-foreground">5 anggota</dt>
        <dd class="tabular-nums">Rp 450.000</dd>
        <dt class="text-muted-foreground">Ruang simpan tambahan</dt>
        <dd class="tabular-nums">Rp 75.000</dd>
      </dl>
    </CollapsibleContent>
  </Collapsible>
</template>
