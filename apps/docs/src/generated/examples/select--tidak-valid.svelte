<script lang="ts">
  import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@oceancn/svelte/select"
</script>

<Select>
  <SelectTrigger aria-invalid="true" class="w-56" aria-label="Jadwal wajib">
    <SelectValue placeholder="Pilih jadwal" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="Harian">Harian</SelectItem>
    <SelectItem value="Mingguan">Mingguan</SelectItem>
    <SelectItem value="Bulanan">Bulanan</SelectItem>
  </SelectContent>
</Select>
