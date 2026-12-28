<script lang="ts">
	import { Portal } from "bits-ui";
	import type { Snippet } from "svelte";
	import type { HTMLAttributes } from "svelte/elements";
	import { cn } from "../../lib/utils.js";
	import Toast from "./toast.svelte";
	import { toast, type ToastManager } from "./toast-manager.svelte.js";

	let {
		toastManager = toast,
		timeout = 5000,
		limit = 3,
		label = "Notifications (F8)",
		class: className,
		children,
		...restProps
	}: Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
		toastManager?: ToastManager;
		/** Milliseconds until a toast closes, unless the toast sets its own. */
		timeout?: number;
		/** How many toasts are visible at once. */
		limit?: number;
		/** Name of the region for screen readers. F8 moves focus to it. */
		label?: string;
		children?: Snippet;
	} = $props();

	let viewport = $state<HTMLElement | null>(null);
	let hovering = $state(false);
	let focused = $state(false);
	let away = $state(false);
	let cameFrom: HTMLElement | null = null;

	const toasts = $derived(toastManager.toasts);
	const open = $derived(toasts.filter((item) => !item.ending));
	const expanded = $derived((hovering || focused) && open.length > 0);
	const announcement = (item: (typeof toasts)[number]) =>
		[item.title, item.description].filter(Boolean).join(". ");

	// A toast that closes takes the pointer or focus with it, without any event.
	$effect(() => {
		if (open.length) return;
		hovering = false;
		if (focused) cameFrom?.focus();
		focused = false;
	});

	const stack = $derived(
		toasts.map((item, position) => {
			// A closing toast keeps its place. The others move up as if it were already gone.
			const before = toasts.slice(0, position).filter((other) => !other.ending);
			return {
				item,
				index: item.ending ? position : before.length,
				offset: before.reduce((sum, other) => sum + other.height, 0),
			};
		})
	);
</script>

<svelte:window
	onblur={() => (away = true)}
	onfocus={() => (away = false)}
	onkeydown={(event) => {
		if (event.key !== "F8" || !open.length) return;
		cameFrom = document.activeElement as HTMLElement | null;
		viewport?.focus();
	}}
/>

{@render children?.()}

<Portal>
	<div
		bind:this={viewport}
		role="region"
		aria-label={label}
		tabindex="-1"
		data-slot="toast-viewport"
		data-expanded={expanded ? "" : undefined}
		style:--toast-frontmost-height={open[0]?.height ? `${open[0].height}px` : undefined}
		class={cn(
			"pointer-events-none fixed inset-x-4 bottom-4 z-50 mx-auto w-auto max-w-sm outline-none sm:right-4 sm:left-auto sm:mx-0 sm:w-full",
			className
		)}
		onpointerenter={(event) => (hovering = event.pointerType !== "touch")}
		onpointerleave={() => (hovering = false)}
		onfocusin={() => (focused = true)}
		onfocusout={(event) => (focused = !!viewport?.contains(event.relatedTarget as Node | null))}
		{...restProps}
	>
		{#each stack as { item, index, offset } (item.id)}
			<Toast
				toast={item}
				{index}
				{offset}
				{expanded}
				limited={index >= limit}
				paused={expanded || away}
				timeout={item.timeout ?? timeout}
				onclose={() => {
					toastManager.close(item.id);
					if (focused) viewport?.focus();
				}}
				onremove={() => toastManager.remove(item.id)}
			/>
		{/each}
	</div>
	<!-- Always on the page, because screen readers only announce changes to regions they already know. -->
	{#each ["low", "high"] as const as priority (priority)}
		<div class="sr-only" aria-live={priority === "high" ? "assertive" : "polite"}>
			{#each open.filter((item) => (item.priority ?? "low") === priority) as item (item.id)}
				<p>{announcement(item)}</p>
			{/each}
		</div>
	{/each}
</Portal>
