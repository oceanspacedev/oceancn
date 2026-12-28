# Navigation Menu (Vue)

Menu situs dengan panel berisi tautan.

Pasang: `npx -y oceancn@latest add navigation-menu`

```ts
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
```

## Contoh

```vue
<script setup lang="ts">
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"

const products = [
  { title: "Pembayaran", description: "Terima kartu, transfer bank dan QRIS." },
  { title: "Faktur", description: "Kirim tagihan dan pantau pelunasannya." },
  { title: "Laporan", description: "Ringkasan arus kas setiap hari." },
  { title: "Penggajian", description: "Hitung dan bayar gaji tepat waktu." },
]
</script>

<template>
  <NavigationMenu :viewport="false">
    <NavigationMenuList>
      <NavigationMenuItem>
        <NavigationMenuTrigger>Produk</NavigationMenuTrigger>
        <NavigationMenuContent>
          <ul class="grid w-72 gap-1 sm:w-[28rem] sm:grid-cols-2">
            <li v-for="product in products" :key="product.title">
              <NavigationMenuLink href="#">
                <div class="grid gap-1">
                  <div class="font-medium">{{ product.title }}</div>
                  <p class="text-muted-foreground">{{ product.description }}</p>
                </div>
              </NavigationMenuLink>
            </li>
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuTrigger>Bantuan</NavigationMenuTrigger>
        <NavigationMenuContent>
          <ul class="grid w-48 gap-1">
            <li>
              <NavigationMenuLink href="#">Panduan</NavigationMenuLink>
            </li>
            <li>
              <NavigationMenuLink href="#">Hubungi kami</NavigationMenuLink>
            </li>
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink href="#" :class="navigationMenuTriggerStyle()">Harga</NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenuList>
  </NavigationMenu>
</template>
```

## Referensi

Properti lain diteruskan ke Reka UI: https://reka-ui.com/docs/components/navigation-menu
