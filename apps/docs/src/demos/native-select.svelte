<script lang="ts">
  import { Label } from "@oceanui/svelte/label"
  import {
    NativeSelect,
    NativeSelectOptGroup,
    NativeSelectOption,
  } from "@oceanui/svelte/native-select"
</script>

<div class="grid w-full max-w-xs gap-2">
  <Label for="zona-svelte">Zona waktu</Label>
  <NativeSelect id="zona-svelte" class="w-full" value="wib">
    <NativeSelectOptGroup label="Indonesia">
      <NativeSelectOption value="wib">WIB, Jakarta</NativeSelectOption>
      <NativeSelectOption value="wita">WITA, Makassar</NativeSelectOption>
      <NativeSelectOption value="wit">WIT, Jayapura</NativeSelectOption>
    </NativeSelectOptGroup>
    <NativeSelectOptGroup label="Lainnya">
      <NativeSelectOption value="sgt">Singapura</NativeSelectOption>
    </NativeSelectOptGroup>
  </NativeSelect>
</div>
