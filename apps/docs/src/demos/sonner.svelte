<script lang="ts">
  import { toast } from "svelte-sonner"
  import { Button } from "@oceanui/svelte/button"
  import { Toaster } from "@oceanui/svelte/sonner"

  function send() {
    toast("Faktur dikirim", {
      description: "INV-012 ke Bumi Raya",
      action: { label: "Urungkan", onClick: () => toast("Pengiriman dibatalkan") },
    })
  }
</script>

<div class="flex flex-wrap justify-center gap-2">
  <Button variant="secondary" onclick={send}>Kirim faktur</Button>
  <Button variant="secondary" onclick={() => toast.success("Perubahan tersimpan")}>Berhasil</Button>
  <Button variant="secondary" onclick={() => toast.warning("Kuota hampir habis")}>Peringatan</Button>
  <Button variant="secondary" onclick={() => toast.error("Pembayaran gagal")}>Gagal</Button>
  <Toaster />
</div>
