<script lang="ts">
  import {
    Combobox,
    ComboboxChip,
    ComboboxChips,
    ComboboxChipsInput,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxList,
  } from "@oceancn/svelte/combobox"
  import { Label } from "@oceancn/svelte/label"

  const cities = ["Bandung", "Denpasar", "Jakarta", "Makassar", "Medan", "Surabaya", "Yogyakarta"]
  let city = $state("")
  let branches = $state(["Jakarta", "Medan"])
</script>

<div class="grid w-full max-w-xs gap-5">
  <div class="grid gap-2">
    <Label for="kota-svelte">Kota pengiriman</Label>
    <Combobox bind:value={city}>
      <ComboboxInput id="kota-svelte" placeholder="Cari kota" />
      <ComboboxContent>
        <ComboboxEmpty>Kota tidak ditemukan.</ComboboxEmpty>
        <ComboboxList>
          {#each cities as name (name)}
            <ComboboxItem value={name} label={name} />
          {/each}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  </div>
  <div class="grid gap-2">
    <Label for="cabang-svelte">Cabang</Label>
    <Combobox type="multiple" bind:value={branches}>
      <ComboboxChips>
        {#each branches as name (name)}
          <ComboboxChip value={name}>{name}</ComboboxChip>
        {/each}
        <ComboboxChipsInput id="cabang-svelte" placeholder="Tambah cabang" />
      </ComboboxChips>
      <ComboboxContent>
        <ComboboxEmpty>Kota tidak ditemukan.</ComboboxEmpty>
        <ComboboxList>
          {#each cities as name (name)}
            <ComboboxItem value={name} label={name} />
          {/each}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  </div>
</div>
