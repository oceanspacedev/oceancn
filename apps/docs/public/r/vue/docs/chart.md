# Chart (Vue)

Grafik dengan warna, legenda dan tooltip yang seragam.

Pasang: `npx -y oceancn@latest add chart`

```ts
import { ChartContainer, ChartTooltip } from "@/components/ui/chart"
```

## Contoh

```vue
<script setup lang="ts">
import { VisAxis, VisGroupedBar, VisXYContainer } from "@unovis/vue"
import {
  ChartContainer,
  ChartCrosshair,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  componentToString,
  type ChartConfig,
} from "@/components/ui/chart"

const data = [
  { month: "Jan", masuk: 186, keluar: 80 },
  { month: "Feb", masuk: 305, keluar: 200 },
  { month: "Mar", masuk: 237, keluar: 120 },
  { month: "Apr", masuk: 173, keluar: 190 },
  { month: "Mei", masuk: 209, keluar: 130 },
  { month: "Jun", masuk: 214, keluar: 140 },
]
type Month = (typeof data)[number]

const config = {
  masuk: { label: "Uang masuk", color: "var(--chart-1)" },
  keluar: { label: "Uang keluar", color: "var(--chart-3)" },
} satisfies ChartConfig
const colors = [config.masuk.color, config.keluar.color]

const x = (_: Month, i: number) => i
const y = [(d: Month) => d.masuk, (d: Month) => d.keluar]
const monthOf = (i: number | Date) => data[Math.round(Number(i))]?.month ?? ""
const tooltip = componentToString(config, ChartTooltipContent, { labelFormatter: monthOf })
</script>

<template>
  <figure class="grid w-full max-w-lg gap-3">
    <figcaption class="text-sm font-medium">Arus kas, dalam juta rupiah</figcaption>
    <ChartContainer :config="config" class="aspect-auto h-60 w-full">
      <VisXYContainer :data="data" :y-domain="[0, 320]">
        <VisGroupedBar :x="x" :y="y" :color="colors" :rounded-corners="4" :group-max-width="42" :bar-padding="0.05" />
        <VisAxis
          type="x"
          :tick-format="monthOf"
          :tick-values="data.map((_, i) => i)"
          :tick-line="false"
          :domain-line="false"
          :grid-line="false"
        />
        <VisAxis type="y" :num-ticks="4" :tick-format="() => ''" :tick-line="false" :domain-line="false" />
        <ChartTooltip />
        <ChartCrosshair :template="tooltip" :color="colors" />
      </VisXYContainer>
      <ChartLegendContent />
    </ChartContainer>
  </figure>
</template>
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
