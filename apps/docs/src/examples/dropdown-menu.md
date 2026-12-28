## Tombol opsi

Pola umum di ujung baris tabel atau kartu.

```html
<DropdownMenu>
  <Button as="DropdownMenuTrigger" variant="ghost" size="icon" aria-label="Opsi">
    <DotsThreeIcon />
  </Button>
  <DropdownMenuContent align="end" class="w-44">
    <DropdownMenuItem>Buka</DropdownMenuItem>
    <DropdownMenuItem>Bagikan</DropdownMenuItem>
    <DropdownMenuItem disabled>Pindahkan</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem variant="destructive">Hapus</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```
