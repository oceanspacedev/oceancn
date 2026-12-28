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
} from "@oceancn/react/sidebar"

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
