## Dari tepi lain

```html
<div class="flex flex-wrap gap-2">
  <Sheet>
    <Button as="SheetTrigger" variant="secondary">Dari kiri</Button>
    <SheetContent side="left">
      <SheetHeader>
        <SheetTitle>Dari kiri</SheetTitle>
        <SheetDescription>Panel ini masuk dari tepi yang Anda pilih.</SheetDescription>
      </SheetHeader>
    </SheetContent>
  </Sheet>
  <Sheet>
    <Button as="SheetTrigger" variant="secondary">Dari bawah</Button>
    <SheetContent side="bottom">
      <SheetHeader>
        <SheetTitle>Dari bawah</SheetTitle>
        <SheetDescription>Panel ini masuk dari tepi yang Anda pilih.</SheetDescription>
      </SheetHeader>
    </SheetContent>
  </Sheet>
</div>
```
