<script lang="ts">
  import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
    InputGroupText,
  } from "@oceanui/svelte/input-group"
</script>

<InputGroup class="max-w-sm">
  <InputGroupAddon>
    <InputGroupText>Rp</InputGroupText>
  </InputGroupAddon>
  <InputGroupInput aria-label="Harga" placeholder="0" />
  <InputGroupAddon align="inline-end">
    <InputGroupText>per bulan</InputGroupText>
  </InputGroupAddon>
</InputGroup>
