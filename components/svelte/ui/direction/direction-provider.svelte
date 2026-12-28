<script lang="ts">
	import { BitsConfig } from "bits-ui";
	import type { Snippet } from "svelte";
	import type { Direction } from "./direction.js";

	let { direction = "ltr", children }: { direction?: Direction; children?: Snippet } = $props();
</script>

<BitsConfig dir={direction}>
	{@render children?.()}
</BitsConfig>
