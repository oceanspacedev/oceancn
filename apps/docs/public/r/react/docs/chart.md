# Chart (React)

Grafik dengan warna, legenda dan tooltip yang seragam.

Pasang: `npx -y oceancn@latest add chart`

```ts
import { ChartContainer, ChartTooltip } from "@/components/ui/chart"
```

## Contoh

```tsx
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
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

const config = {
  masuk: { label: "Uang masuk", color: "var(--chart-1)" },
  keluar: { label: "Uang keluar", color: "var(--chart-3)" },
} satisfies ChartConfig

export default function ChartDemo() {
  return (
    <figure className="grid w-full max-w-lg gap-3">
      <figcaption className="text-sm font-medium">Arus kas, dalam juta rupiah</figcaption>
      <ChartContainer config={config} className="aspect-auto h-60 w-full">
        <BarChart accessibilityLayer data={data} barSize={20} barGap={2}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <ChartLegend itemSorter={null} content={<ChartLegendContent />} />
          <Bar dataKey="masuk" fill="var(--color-masuk)" radius={[4, 4, 0, 0]} />
          <Bar dataKey="keluar" fill="var(--color-keluar)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ChartContainer>
    </figure>
  )
}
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
