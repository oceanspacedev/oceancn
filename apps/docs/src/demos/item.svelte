<script lang="ts">
  import DotsThreeIcon from "phosphor-svelte/lib/DotsThreeIcon"
  import ShieldCheckIcon from "phosphor-svelte/lib/ShieldCheckIcon"
  import { Avatar, AvatarFallback } from "@oceanui/svelte/avatar"
  import { Button } from "@oceanui/svelte/button"
  import {
    Item,
    ItemActions,
    ItemContent,
    ItemDescription,
    ItemGroup,
    ItemMedia,
    ItemTitle,
  } from "@oceanui/svelte/item"

  const members = [
    { name: "Rina Ayu", initials: "RA", role: "Pemilik" },
    { name: "Bagas Saputra", initials: "BS", role: "Editor" },
  ]
</script>

<div class="grid w-full max-w-md gap-4">
  <Item variant="outline">
    <ItemMedia variant="icon">
      <ShieldCheckIcon />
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
    {#each members as member (member.name)}
      <Item size="sm" role="listitem">
        <ItemMedia>
          <Avatar>
            <AvatarFallback>{member.initials}</AvatarFallback>
          </Avatar>
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{member.name}</ItemTitle>
          <ItemDescription>{member.role}</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="ghost" size="icon-sm" aria-label={`Opsi untuk ${member.name}`}>
            <DotsThreeIcon />
          </Button>
        </ItemActions>
      </Item>
    {/each}
  </ItemGroup>
</div>
