## Di tombol ikon

Tooltip melengkapi `aria-label`, bukan menggantikannya.

```html
<TooltipProvider>
  <Tooltip>
    <Button as="TooltipTrigger" variant="ghost" size="icon" aria-label="Unduh">
      <DownloadSimpleIcon />
    </Button>
    <TooltipContent side="right">Unduh laporan</TooltipContent>
  </Tooltip>
</TooltipProvider>
```
