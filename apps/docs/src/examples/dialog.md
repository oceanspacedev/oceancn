## Tanpa tombol silang

Sediakan tombol lain untuk menutupnya.

```html
<Dialog>
  <Button as="DialogTrigger" variant="secondary">Lihat kode undangan</Button>
  <DialogContent showCloseButton={false}>
    <DialogHeader>
      <DialogTitle>Kode undangan</DialogTitle>
      <DialogDescription>Berlaku sampai hari Jumat.</DialogDescription>
    </DialogHeader>
    <p class="text-2xl font-semibold tracking-widest">LAUT-204</p>
    <DialogFooter>
      <Button as="DialogClose">Selesai</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```
