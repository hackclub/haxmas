<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		href?: string;
		color?: string;
		className?: string;
		onclick?: () => void;
		children?: Snippet;
	}

	let { href, color = '#2196f3', className = '', onclick, children }: Props = $props();

	let hovered = $state(false);
	let currentBg = $derived(hovered ? '#1976d2' : color);
</script>

{#if href}
	<a {href} class={className} style="text-decoration: none; color: inherit;">
		<button
			class="btn"
			style="background-color: {currentBg};"
			onmouseover={() => (hovered = true)}
			onmouseout={() => (hovered = false)}
			onfocus={() => (hovered = true)}
			onblur={() => (hovered = false)}
		>
			{@render children?.()}
		</button>
	</a>
{:else}
	<button
		class="btn {className}"
		style="background-color: {currentBg};"
		{onclick}
		onmouseover={() => (hovered = true)}
		onmouseout={() => (hovered = false)}
		onfocus={() => (hovered = true)}
		onblur={() => (hovered = false)}
	>
		{@render children?.()}
	</button>
{/if}

<style>
	.btn {
		padding: 10px 24px;
		border-radius: 8px;
		border: 2px solid #1976d2;
		color: white;
		font-weight: 500;
		font-size: 1rem;
		cursor: pointer;
		transition: background 0.2s;
		pointer-events: all;
		white-space: nowrap;
	}

	@media (max-width: 768px) {
		.btn {
			padding: 8px 18px;
			font-size: 0.9rem;
		}
	}

	@media (max-width: 480px) {
		.btn {
			padding: 6px 14px;
			font-size: 0.85rem;
		}
	}
</style>
