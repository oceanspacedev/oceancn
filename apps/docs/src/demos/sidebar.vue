<script setup lang="ts">
import { PhChartBar, PhGear, PhHouse, PhReceipt, PhStorefront, PhUsers } from "@phosphor-icons/vue"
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
} from "@oceancn/vue/sidebar"

const pages = [
  { title: "Beranda", icon: PhHouse, active: true },
  { title: "Transaksi", icon: PhReceipt, active: false },
  { title: "Pelanggan", icon: PhUsers, active: false },
  { title: "Laporan", icon: PhChartBar, active: false },
]
</script>

<template>
  <SidebarProvider class="border-border relative h-96 min-h-0 transform-gpu overflow-hidden rounded-lg border">
    <Sidebar collapsible="icon" class="h-full">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <PhStorefront />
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
              <SidebarMenuItem v-for="page in pages" :key="page.title">
                <SidebarMenuButton :is-active="page.active" as-child>
                  <a href="#">
                    <component :is="page.icon" />
                    <span>{{ page.title }}</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <PhGear />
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
</template>
