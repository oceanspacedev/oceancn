<script lang="ts">
  import MinusIcon from "phosphor-svelte/lib/MinusIcon"
  import PlusIcon from "phosphor-svelte/lib/PlusIcon"
  import { Button } from "@oceanui/svelte/button"
  import { ButtonGroup } from "@oceanui/svelte/button-group"
</script>

<ButtonGroup orientation="vertical" aria-label="Perbesaran">
  <Button variant="secondary" size="icon" aria-label="Perbesar">
    <PlusIcon />
  </Button>
  <Button variant="secondary" size="icon" aria-label="Perkecil">
    <MinusIcon />
  </Button>
</ButtonGroup>
