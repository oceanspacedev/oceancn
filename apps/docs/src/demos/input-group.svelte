<script lang="ts">
  import MagnifyingGlassIcon from "phosphor-svelte/lib/MagnifyingGlassIcon"
  import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
    InputGroupText,
  } from "@oceanui/svelte/input-group"
</script>

<div class="grid w-full max-w-sm gap-3">
  <InputGroup>
    <InputGroupAddon>
      <MagnifyingGlassIcon />
    </InputGroupAddon>
    <InputGroupInput aria-label="Cari proyek" placeholder="Cari proyek" />
  </InputGroup>
  <InputGroup>
    <InputGroupInput aria-label="Subdomain" placeholder="nama-tim" />
    <InputGroupAddon align="inline-end">
      <InputGroupText>.contoh.com</InputGroupText>
    </InputGroupAddon>
  </InputGroup>
</div>
