<script lang="ts">
  import CheckIcon from "phosphor-svelte/lib/CheckIcon"
  import PencilSimpleIcon from "phosphor-svelte/lib/PencilSimpleIcon"
  import WarningCircleIcon from "phosphor-svelte/lib/WarningCircleIcon"
  import { Trace, TraceIcon, TraceLine, TraceTitle } from "@oceancn/svelte/trace"
</script>

<Trace class="w-full max-w-sm">
  <TraceLine>
    <TraceIcon>
      <CheckIcon />
    </TraceIcon>
    <TraceTitle>Data diambil</TraceTitle>
  </TraceLine>
  <TraceLine status="error">
    <TraceIcon>
      <WarningCircleIcon />
    </TraceIcon>
    <TraceTitle>Ongkos kirim tidak ditemukan</TraceTitle>
  </TraceLine>
  <TraceLine status="pending">
    <TraceIcon>
      <PencilSimpleIcon />
    </TraceIcon>
    <TraceTitle>Menulis laporan</TraceTitle>
  </TraceLine>
</Trace>
