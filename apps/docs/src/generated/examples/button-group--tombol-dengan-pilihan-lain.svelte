<script lang="ts">
  import CaretDownIcon from "phosphor-svelte/lib/CaretDownIcon"
  import { Button } from "@oceancn/svelte/button"
  import { ButtonGroup } from "@oceancn/svelte/button-group"
</script>

<ButtonGroup>
  <Button>Terbitkan</Button>
  <Button size="icon" aria-label="Pilihan lain">
    <CaretDownIcon />
  </Button>
</ButtonGroup>
