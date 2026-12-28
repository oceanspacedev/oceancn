<script lang="ts">
	import { onMount, tick, untrack } from "svelte";
	import XIcon from "phosphor-svelte/lib/XIcon";
	import { Button } from "../button/index.js";
	import { cn } from "../../lib/utils.js";
	import ToastIcon from "./toast-icon.svelte";
	import type { ToastObject } from "./toast-manager.svelte.js";

	let {
		toast,
		index,
		offset,
		expanded,
		limited,
		paused,
		timeout,
		onclose,
		onremove,
	}: {
		toast: ToastObject;
		index: number;
		offset: number;
		expanded: boolean;
		limited: boolean;
		paused: boolean;
		timeout: number;
		onclose: () => void;
		onremove: () => void;
	} = $props();

	const SWIPE_DISTANCE = 40;
	const id = $props.id();

	let node: HTMLElement;
	let starting = $state(true);
	let start: { x: number; y: number } | null = null;
	let swipe = $state({ x: 0, y: 0 });
	let swiping = $state(false);
	let swipeDirection = $state<"right" | "down">();

	function measure() {
		// The natural height, even while the stack squeezes the toast to the height of the front one.
		const { height } = node.style;
		node.style.height = "auto";
		toast.height = node.offsetHeight;
		node.style.height = height;
	}

	onMount(() => {
		measure();
		requestAnimationFrame(() => (starting = false));
		let width = node.offsetWidth;
		const observer = new ResizeObserver(() => {
			if (node.offsetWidth === width) return;
			width = node.offsetWidth;
			measure();
		});
		observer.observe(node);
		return () => observer.disconnect();
	});

	$effect(() => {
		if (toast.updateKey) untrack(measure);
	});

	// The clock stops while someone reads, and starts over when the toast changes.
	let remaining = 0;
	$effect(() => {
		void toast.updateKey;
		remaining = timeout;
	});
	$effect(() => {
		void toast.updateKey;
		if (paused || toast.ending || toast.type === "loading" || timeout <= 0) return;
		const startedAt = Date.now();
		const timer = setTimeout(() => onclose(), remaining);
		return () => {
			clearTimeout(timer);
			remaining = Math.max(remaining - (Date.now() - startedAt), 0);
		};
	});

	$effect(() => {
		if (!toast.ending) return;
		tick().then(async () => {
			await Promise.allSettled(node.getAnimations().map((animation) => animation.finished));
			onremove();
		});
	});

	function onpointerdown(event: PointerEvent) {
		if (event.button !== 0 || (event.target as HTMLElement).closest("button, a")) return;
		start = { x: event.clientX, y: event.clientY };
	}

	function onpointermove(event: PointerEvent) {
		if (!start) return;
		const x = Math.max(event.clientX - start.x, 0);
		const y = Math.max(event.clientY - start.y, 0);
		if (!swiping && Math.max(x, y) < 5) return;
		if (!swiping) {
			swiping = true;
			node.setPointerCapture(event.pointerId);
		}
		swipe = x > y ? { x, y: 0 } : { x: 0, y };
	}

	function onpointerup() {
		if (swiping && Math.max(swipe.x, swipe.y) > SWIPE_DISTANCE) {
			swipeDirection = swipe.x ? "right" : "down";
			onclose();
		} else {
			swipe = { x: 0, y: 0 };
		}
		start = null;
		swiping = false;
	}
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
<div
	bind:this={node}
	role="group"
	tabindex="0"
	aria-labelledby={toast.title ? `${id}-title` : undefined}
	aria-describedby={toast.description ? `${id}-description` : undefined}
	data-slot="toast"
	data-type={toast.type}
	data-expanded={expanded ? "" : undefined}
	data-limited={limited ? "" : undefined}
	data-starting-style={starting ? "" : undefined}
	data-ending-style={toast.ending ? "" : undefined}
	data-swiping={swiping ? "" : undefined}
	data-swipe-direction={swipeDirection}
	inert={limited || toast.ending}
	style:--toast-index={index}
	style:--toast-offset-y={`${offset}px`}
	style:--toast-height={toast.height ? `${toast.height}px` : "auto"}
	style:--toast-swipe-movement-x={`${swipe.x}px`}
	style:--toast-swipe-movement-y={`${swipe.y}px`}
	class={cn(
		"group/toast pointer-events-auto absolute right-0 bottom-0 z-[calc(1000-var(--toast-index))] w-full origin-bottom touch-none border bg-popover text-popover-foreground shadow-lg will-change-transform outline-none select-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 rounded-xl! border-border! bg-popover! text-popover-foreground! shadow-lg! data-[type=error]:border-destructive/40! data-[type=error]:text-destructive-text! data-[type=info]:border-info/40! data-[type=info]:text-info-text! data-[type=success]:border-success/40! data-[type=success]:text-success-text! data-[type=warning]:border-warning/40! data-[type=warning]:text-warning-text! **:data-description:text-muted-foreground! **:data-[slot=toast-title]:font-semibold [&:is([data-type=success],[data-type=info],[data-type=warning],[data-type=error])_:is([data-description],[data-icon],[data-slot=toast-description],[data-slot=toast-icon]>svg)]:text-current!",
		"[--gap:0.75rem] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))]",
		"h-(--height) [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] [transition:transform_500ms_cubic-bezier(0.22,1,0.36,1),opacity_500ms,height_150ms] data-swiping:[transition:none]",
		"after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-['']",
		"data-expanded:h-(--toast-height) data-expanded:[transform:translateX(var(--toast-swipe-movement-x))_translateY(var(--offset-y))]",
		"data-limited:opacity-0 data-starting-style:[transform:translateY(150%)]",
		"[&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)]",
		"data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))]",
		"data-ending-style:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))]"
	)}
	{onpointerdown}
	{onpointermove}
	{onpointerup}
	onpointercancel={onpointerup}
	onkeydown={(event) => {
		if (event.key !== "Escape") return;
		event.stopPropagation();
		onclose();
	}}
>
	<div
		data-slot="toast-content"
		data-behind={index > 0 ? "" : undefined}
		class="flex h-full items-center gap-3 overflow-hidden p-4 transition-opacity duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] data-behind:opacity-0 group-data-expanded/toast:opacity-100"
	>
		<ToastIcon type={toast.type} />
		<div class="flex min-w-0 flex-1 flex-col gap-1">
			{#if toast.title}
				<div id="{id}-title" data-slot="toast-title" class="text-sm font-medium">{toast.title}</div>
			{/if}
			{#if toast.description}
				<div
					id="{id}-description"
					data-slot="toast-description"
					class="text-sm text-muted-foreground"
				>
					{toast.description}
				</div>
			{/if}
		</div>
		{#if toast.actionProps}
			<Button
				variant="outline"
				size="sm"
				data-slot="toast-action"
				class="shrink-0"
				onclick={(event) => {
					toast.actionProps?.onclick?.(event);
					onclose();
				}}
			>
				{toast.actionProps.label}
			</Button>
		{/if}
		<Button
			variant="ghost"
			size="icon-sm"
			data-slot="toast-close"
			aria-label="Close toast"
			class="relative shrink-0 text-muted-foreground after:absolute after:-inset-2 after:content-[''] hover:text-foreground"
			onclick={onclose}
		>
			<XIcon aria-hidden="true" />
		</Button>
	</div>
</div>
