<script lang="ts">
  import FileTextIcon from "phosphor-svelte/lib/FileTextIcon"
  import MagnifyingGlassIcon from "phosphor-svelte/lib/MagnifyingGlassIcon"
  import PencilSimpleIcon from "phosphor-svelte/lib/PencilSimpleIcon"
  import { Badge } from "@oceancn/svelte/badge"
  import {
    Trace,
    TraceCollapsible,
    TraceCollapsibleContent,
    TraceCollapsibleTrigger,
    TraceIcon,
    TraceLine,
    TraceTitle,
  } from "@oceancn/svelte/trace"
</script>

<Trace class="w-full max-w-sm">
  <TraceCollapsible open>
    <TraceCollapsibleTrigger>
      <TraceLine>
        <TraceIcon>
          <MagnifyingGlassIcon />
        </TraceIcon>
        <TraceTitle>Mencari pesanan yang terlambat</TraceTitle>
      </TraceLine>
    </TraceCollapsibleTrigger>
    <TraceCollapsibleContent class="flex flex-wrap gap-1.5">
      <Badge variant="secondary">pesanan</Badge>
      <Badge variant="secondary">pengiriman</Badge>
    </TraceCollapsibleContent>
  </TraceCollapsible>
  <TraceLine>
    <TraceIcon>
      <FileTextIcon />
    </TraceIcon>
    <TraceTitle>Membaca 12 catatan kurir</TraceTitle>
  </TraceLine>
  <TraceLine status="running">
    <TraceIcon>
      <PencilSimpleIcon />
    </TraceIcon>
    <TraceTitle>Menulis ringkasan</TraceTitle>
  </TraceLine>
</Trace>
