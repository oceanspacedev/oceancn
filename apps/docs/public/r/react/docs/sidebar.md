# Sidebar (React)

Menu utama aplikasi yang bisa diciutkan.

Pasang: `npx -y oceancn@latest add sidebar`

```ts
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar"
```

## Contoh

```tsx
import {
  ChartBarIcon,
  GearIcon,
  HouseIcon,
  ReceiptIcon,
  StorefrontIcon,
  UsersIcon,
} from "@phosphor-icons/react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

const pages = [
  { title: "Beranda", icon: HouseIcon, active: true },
  { title: "Transaksi", icon: ReceiptIcon, active: false },
  { title: "Pelanggan", icon: UsersIcon, active: false },
  { title: "Laporan", icon: ChartBarIcon, active: false },
]

export default function SidebarDemo() {
  return (
    <SidebarProvider className="border-border relative h-96 min-h-0 transform-gpu overflow-hidden rounded-lg border">
      <Sidebar collapsible="icon" className="h-full">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <StorefrontIcon />
                <span className="font-medium">Toko Samudra</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Menu</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {pages.map((page) => (
                  <SidebarMenuItem key={page.title}>
                    <SidebarMenuButton isActive={page.active} render={<a href="#" />}>
                      <page.icon />
                      <span>{page.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <GearIcon />
                <span>Pengaturan</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="border-hairline flex h-12 items-center gap-2 border-b px-3">
          <SidebarTrigger aria-label="Buka atau tutup menu" />
          <span className="font-medium">Beranda</span>
        </header>
        <p className="text-muted-foreground p-4 text-sm">Isi halaman tampil di sini.</p>
      </SidebarInset>
    </SidebarProvider>
  )
}
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| SidebarProvider | `open` | `boolean` |  | Terbuka atau tidak |
| Sidebar | `side` | `"left" \| "right"` | `left` | Muncul di sisi mana |
| Sidebar | `variant` | `"sidebar" \| "floating" \| "inset"` | `sidebar` | Gaya tampilan |
| Sidebar | `collapsible` | `"offcanvas" \| "icon" \| "none"` | `offcanvas` | Cara menciut |
| SidebarMenuButton | `isActive` | `boolean` | `false` | Tandai sebagai halaman yang sedang dibuka |
| SidebarMenuButton | `variant` | `"default" \| "outline"` | `default` | Gaya tampilan |
| SidebarMenuButton | `size` | `"default" \| "sm" \| "lg"` | `default` | Ukuran |
| SidebarMenuAction | `showOnHover` | `boolean` | `false` | Tampil hanya saat kursor di atasnya |
| SidebarMenuSkeleton | `showIcon` | `boolean` | `false` | Tampilkan tempat ikon |
| SidebarMenuSubButton | `size` | `"sm" \| "md"` | `md` | Ukuran |
| SidebarMenuSubButton | `isActive` | `boolean` | `false` | Tandai sebagai halaman yang sedang dibuka |
