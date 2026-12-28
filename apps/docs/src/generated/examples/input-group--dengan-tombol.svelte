<script lang="ts">
  import CopyIcon from "phosphor-svelte/lib/CopyIcon"
  import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupInput,
  } from "@oceancn/svelte/input-group"
</script>

<InputGroup class="max-w-sm">
  <InputGroupInput aria-label="Tautan undangan" readonly value="contoh.com/u/8f2k" />
  <InputGroupAddon align="inline-end">
    <InputGroupButton size="icon-xs" aria-label="Salin tautan">
      <CopyIcon />
    </InputGroupButton>
  </InputGroupAddon>
</InputGroup>
