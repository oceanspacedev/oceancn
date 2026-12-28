## Dengan tombol

```html
<InputGroup class="max-w-sm">
  <InputGroupInput aria-label="Tautan undangan" readonly defaultValue="contoh.com/u/8f2k" />
  <InputGroupAddon align="inline-end">
    <InputGroupButton size="icon-xs" aria-label="Salin tautan">
      <CopyIcon />
    </InputGroupButton>
  </InputGroupAddon>
</InputGroup>
```

## Awalan dan akhiran

```html
<InputGroup class="max-w-sm">
  <InputGroupAddon>
    <InputGroupText>Rp</InputGroupText>
  </InputGroupAddon>
  <InputGroupInput aria-label="Harga" placeholder="0" />
  <InputGroupAddon align="inline-end">
    <InputGroupText>per bulan</InputGroupText>
  </InputGroupAddon>
</InputGroup>
```
