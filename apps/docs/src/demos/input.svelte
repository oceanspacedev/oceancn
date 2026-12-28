<script lang="ts">
  import { Input } from "@oceanui/svelte/input"
</script>

<div class="grid w-full max-w-sm gap-3">
  <Input aria-label="Nama proyek" placeholder="Nama proyek" />
  <Input aria-label="Domain" value="contoh.com" />
  <Input aria-label="Domain tidak valid" aria-invalid="true" value="contoh" />
  <Input aria-label="Nonaktif" disabled placeholder="Nonaktif" />
</div>
