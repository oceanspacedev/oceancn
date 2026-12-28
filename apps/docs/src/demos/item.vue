<script setup lang="ts">
import { PhDotsThree, PhShieldCheck } from "@phosphor-icons/vue"
import { Avatar, AvatarFallback } from "@oceancn/vue/avatar"
import { Button } from "@oceancn/vue/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@oceancn/vue/item"

const members = [
  { name: "Rina Ayu", initials: "RA", role: "Pemilik" },
  { name: "Bagas Saputra", initials: "BS", role: "Editor" },
]
</script>

<template>
  <div class="grid w-full max-w-md gap-4">
    <Item variant="outline">
      <ItemMedia variant="icon">
        <PhShieldCheck />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Verifikasi dua langkah</ItemTitle>
        <ItemDescription>Minta kode tambahan setiap kali masuk.</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button variant="secondary" size="sm">Aktifkan</Button>
      </ItemActions>
    </Item>
    <ItemGroup class="gap-0">
      <Item v-for="member in members" :key="member.name" size="sm" role="listitem">
        <ItemMedia>
          <Avatar>
            <AvatarFallback>{{ member.initials }}</AvatarFallback>
          </Avatar>
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{{ member.name }}</ItemTitle>
          <ItemDescription>{{ member.role }}</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="ghost" size="icon-sm" :aria-label="`Opsi untuk ${member.name}`">
            <PhDotsThree />
          </Button>
        </ItemActions>
      </Item>
    </ItemGroup>
  </div>
</template>
