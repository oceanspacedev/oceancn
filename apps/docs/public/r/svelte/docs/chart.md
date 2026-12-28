# Chart (Svelte)

Grafik dengan warna, legenda dan tooltip yang seragam.

Pasang: `npx -y oceancn@latest add chart`

```ts
import { ChartContainer, ChartTooltip } from "@/components/ui/chart"
```

## Contoh

```svelte
<script lang="ts">
  import { BarChart } from "layerchart"
  import { ChartContainer, ChartTooltip, type ChartConfig } from "@/components/ui/chart"

  const data = [
    { month: "Jan", masuk: 186, keluar: 80 },
    { month: "Feb", masuk: 305, keluar: 200 },
    { month: "Mar", masuk: 237, keluar: 120 },
    { month: "Apr", masuk: 173, keluar: 190 },
    { month: "Mei", masuk: 209, keluar: 130 },
    { month: "Jun", masuk: 214, keluar: 140 },
  ]

  const config = {
    masuk: { label: "Uang masuk", color: "var(--chart-1)" },
    keluar: { label: "Uang keluar", color: "var(--chart-3)" },
  } satisfies ChartConfig
  const series = Object.entries(config).map(([key, { label, color }]) => ({ key, label, color }))
</script>

<figure class="grid w-full max-w-lg gap-3">
  <figcaption class="text-sm font-medium">Arus kas, dalam juta rupiah</figcaption>
  <ChartContainer {config} class="aspect-auto h-60 w-full">
    <BarChart {data} x="month" axis="x" {series} seriesLayout="group" bandPadding={0.45} groupPadding={0.05} legend>
      {#snippet tooltip()}
        <ChartTooltip />
      {/snippet}
    </BarChart>
  </ChartContainer>
</figure>
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| ChartTooltipContent | `hideLabel` | `boolean` | `false` |  |
| ChartTooltipContent | `hideIndicator` | `boolean` | `false` |  |
| ChartTooltipContent | `indicator` | `"line" \| "dot" \| "dashed"` | `dot` | Bentuk penanda warna |
| ChartTooltipContent | `nameKey` | `string` |  |  |
| ChartTooltipContent | `labelKey` | `string` |  |  |
| ChartLegendContent | `nameKey` | `string` |  |  |
