# Navigation Menu (React)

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

```tsx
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

export default function NavigationMenuDemo() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Produk</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-72 gap-1 sm:w-[28rem] sm:grid-cols-2">
              {products.map((product) => (
                <li key={product.title}>
                  <NavigationMenuLink href="#">
                    <div className="grid gap-1">
                      <div className="font-medium">{product.title}</div>
                      <p className="text-muted-foreground">{product.description}</p>
                    </div>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Bantuan</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-48 gap-1">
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
          <NavigationMenuLink href="#" className={navigationMenuTriggerStyle()}>Harga</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}
```

## Referensi

Properti lain diteruskan ke Base UI: https://base-ui.com/react/components/navigation-menu
