<script lang="ts">
	import { Select as SelectPrimitive } from "bits-ui";

	let {
		open = $bindable(false),
		value = $bindable(),
		type = "single",
		...restProps
	}: SelectPrimitive.RootProps | (Omit<Extract<SelectPrimitive.RootProps, { type: "single" }>, "type"> & { type?: undefined }) = $props();
</script>

<SelectPrimitive.Root bind:open bind:value={value as never} type={type as never} {...restProps} />
