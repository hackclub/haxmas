<script lang="ts">
	interface Props {
		day: number;
		boxColor?: string;
		ribbonColor?: string;
		width?: number;
		height?: number;
		onclick?: () => void;
	}

	let {
		day,
		boxColor = 'hsla(-150, 45%, 45%, 1)',
		ribbonColor = 'hsla(30, 45%, 70%, 0.75)',
		width = 80,
		height = 60,
		onclick
	}: Props = $props();
</script>

<button class="present-button" {onclick}>
	<svg viewBox="0 0 {width + 20} {height + 40}" class="present-svg">
		<text
			x={(width + 20) / 2}
			y="20"
			text-anchor="middle"
			fill="white"
			font-size="16"
			font-weight="bold"
		>
			Day {day}
		</text>
		<rect x="10" y="30" {width} {height} fill={boxColor} />
		<rect x="10" y={30 + (height - 6) / 2} {width} height="6" fill={ribbonColor} />
		<rect x={10 + (width - 6) / 2} y="30" width="6" {height} fill={ribbonColor} />
	</svg>
</button>

<style>
	.present-button {
		background: none;
		border: none;
		padding: 0;
		cursor: pointer;
		transition: transform 0.2s ease;
	}

	.present-button:hover {
		transform: scale(1.1) translateY(-10px);
	}

	.present-svg {
		width: 120px;
		height: auto;
		display: block;
	}

	@media (max-width: 768px) {
		.present-svg {
			width: 90px;
		}
	}

	@media (max-width: 480px) {
		.present-svg {
			width: 70px;
		}

		.present-button:hover {
			transform: scale(1.05) translateY(-5px);
		}
	}

	@media (max-width: 360px) {
		.present-svg {
			width: 80px;
		}
	}
</style>
