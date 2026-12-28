<script lang="ts">
  import MagnifyingGlassIcon from "phosphor-svelte/lib/MagnifyingGlassIcon"
  import { Marker, MarkerContent, MarkerIcon } from "@oceancn/svelte/marker"
  import { Spinner } from "@oceancn/svelte/spinner"
</script>

<div class="grid w-full max-w-sm gap-6">
  <Marker>
    <MarkerIcon>
      <MagnifyingGlassIcon />
    </MarkerIcon>
    <MarkerContent>Mencari di 4 dokumen</MarkerContent>
  </Marker>
  <Marker role="status">
    <MarkerIcon>
      <Spinner aria-label="Memuat" />
    </MarkerIcon>
    <MarkerContent class="shimmer">Sedang berpikir</MarkerContent>
  </Marker>
  <Marker variant="separator">
    <MarkerContent>Hari ini</MarkerContent>
  </Marker>
</div>
