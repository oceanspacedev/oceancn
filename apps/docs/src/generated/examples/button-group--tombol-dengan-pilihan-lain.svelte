<script lang="ts">
  import CaretDownIcon from "phosphor-svelte/lib/CaretDownIcon"
  import { Button } from "@oceanui/svelte/button"
  import { ButtonGroup } from "@oceanui/svelte/button-group"
</script>

<ButtonGroup>
  <Button>Terbitkan</Button>
  <Button size="icon" aria-label="Pilihan lain">
    <CaretDownIcon />
  </Button>
</ButtonGroup>
