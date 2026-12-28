<script lang="ts">
  import { Card, CardContent, CardHeader } from "@oceancn/svelte/card"
  import { Skeleton } from "@oceancn/svelte/skeleton"
</script>

<Card class="w-full max-w-xs">
  <CardHeader>
    <Skeleton class="h-4 w-1/2" />
    <Skeleton class="h-3 w-3/4" />
  </CardHeader>
  <CardContent>
    <Skeleton class="h-24 w-full" />
  </CardContent>
</Card>
