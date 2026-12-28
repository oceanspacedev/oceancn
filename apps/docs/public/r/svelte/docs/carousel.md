# Carousel (Svelte)

Deretan konten yang bisa digeser.

Pasang: `npx -y oceancn@latest add carousel`

```ts
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel"
```

## Contoh

```svelte
<script lang="ts">
  import { Card, CardContent } from "@/components/ui/card"
  import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
  } from "@/components/ui/carousel"

  const slides = ["Januari", "Februari", "Maret", "April", "Mei"]
</script>

<Carousel class="w-[calc(100%-6rem)] max-w-xs" aria-label="Ringkasan bulanan">
  <CarouselContent>
    {#each slides as slide (slide)}
      <CarouselItem>
        <Card>
          <CardContent class="flex aspect-video items-center justify-center">
            <span class="text-2xl font-semibold">{slide}</span>
          </CardContent>
        </Card>
      </CarouselItem>
    {/each}
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>
```
