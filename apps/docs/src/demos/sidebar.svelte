<script lang="ts">
  import ChartBarIcon from "phosphor-svelte/lib/ChartBarIcon"
  import GearIcon from "phosphor-svelte/lib/GearIcon"
  import HouseIcon from "phosphor-svelte/lib/HouseIcon"
  import ReceiptIcon from "phosphor-svelte/lib/ReceiptIcon"
  import StorefrontIcon from "phosphor-svelte/lib/StorefrontIcon"
  import UsersIcon from "phosphor-svelte/lib/UsersIcon"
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
  } from "@oceancn/svelte/sidebar"

  const pages = [
    { title: "Beranda", icon: HouseIcon, active: true },
    { title: "Transaksi", icon: ReceiptIcon, active: false },
    { title: "Pelanggan", icon: UsersIcon, active: false },
    { title: "Laporan", icon: ChartBarIcon, active: false },
  ]
</script>

<SidebarProvider class="border-border relative h-96 min-h-0 transform-gpu overflow-hidden rounded-lg border">
  <Sidebar collapsible="icon" class="h-full">
    <SidebarHeader>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton>
            <StorefrontIcon />
            <span class="font-medium">Toko Samudra</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Menu</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            {#each pages as page (page.title)}
              <SidebarMenuItem>
                <SidebarMenuButton isActive={page.active}>
                  {#snippet child({ props })}
                    <a href="#" {...props}>
                      <page.icon />
                      <span>{page.title}</span>
                    </a>
                  {/snippet}
                </SidebarMenuButton>
              </SidebarMenuItem>
            {/each}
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
    <header class="border-hairline flex h-12 items-center gap-2 border-b px-3">
      <SidebarTrigger aria-label="Buka atau tutup menu" />
      <span class="font-medium">Beranda</span>
    </header>
    <p class="text-muted-foreground p-4 text-sm">Isi halaman tampil di sini.</p>
  </SidebarInset>
</SidebarProvider>
