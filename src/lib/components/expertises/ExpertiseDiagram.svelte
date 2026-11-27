<script lang="ts" module>
	import type { ExpertiseId } from '#lib/expertises.ts';

	/** Expertise pages that already have their line diagram. */
	export const diagramIds: ExpertiseId[] = ['ia-documentaire'];
</script>

<script lang="ts">
	interface Props {
		id: ExpertiseId;
		class?: string;
	}

	let { id, class: className = '' }: Props = $props();
</script>

<!-- Line diagram that identifies an expertise: ink strokes on ivory, one gold trace. -->
<div class="expertise-diagram {className}" aria-hidden="true">
	<svg viewBox="20 70 460 200" preserveAspectRatio="xMidYMid meet" fill="none">
		{#if id === 'ia-documentaire'}
			<!-- Incoming documents, unsorted -->
			<g class="ink">
				<g transform="rotate(-9 82 168)">
					<rect x="47" y="122" width="70" height="92" rx="3" class="paper" />
					<path d="M58 140h40M58 152h48M58 164h30M58 176h44" class="soft" />
				</g>
				<g transform="rotate(6 96 158)">
					<rect x="61" y="112" width="70" height="92" rx="3" class="paper" />
					<path d="M72 130h44M72 142h36M72 154h48M72 166h28" class="soft" />
				</g>
				<g transform="rotate(-2 104 176)">
					<rect x="69" y="130" width="70" height="92" rx="3" class="paper" />
					<path d="M80 148h46M80 160h34M80 172h42M80 184h24M80 196h38" class="soft" />
				</g>
			</g>
			<path d="M152 176h40" class="ink" />
			<path d="m186 170 8 6-8 6" class="ink" />

			<!-- Control step: fields checked one by one -->
			<g class="ink">
				<rect x="206" y="104" width="86" height="144" rx="4" class="paper" />
				<path d="M218 124h62" class="soft" />
				{#each [146, 170, 194, 218] as y (y)}
					<rect x="218" y={y - 6} width="12" height="12" rx="2" />
					<path d={`M238 ${y}h${y === 194 ? 30 : 42}`} class="soft" />
				{/each}
				<path d="m221 146 3 3 5-6m-8 21 3 3 5-6m-8 45 3 3 5-6" />
			</g>
			<path d="M236 201h38" class="gold" />
			<path d="M306 176h40" class="ink" />
			<path d="m340 170 8 6-8 6" class="ink" />

			<!-- Document repository: every piece filed in its case -->
			<g class="ink">
				<rect x="360" y="86" width="96" height="180" rx="4" class="paper" />
				{#each [0, 1, 2] as row (row)}
					{#each [0, 1] as col (col)}
						{@const x = 370 + col * 42}
						{@const y = 98 + row * 56}
						<path
							d={`M${x} ${y + 8}h12l4-5h18v40h-34Z`}
							class={row === 1 && col === 1 ? 'gold fill' : ''}
						/>
					{/each}
				{/each}
			</g>
			<!-- Trace from the checked field to its filed source -->
			<path d="M274 201c40 0 58-28 98-28" class="gold dashed" />
			<circle cx="274" cy="201" r="3" class="gold dot" />
		{/if}
	</svg>
</div>

<style>
	.expertise-diagram {
		position: relative;
		overflow: hidden;
		display: grid;
		place-items: center;
		padding: 6%;
		background-color: var(--color-ivory);
		background-image:
			linear-gradient(90deg, rgb(29 32 36 / 7%) 1px, transparent 1px),
			linear-gradient(rgb(29 32 36 / 7%) 1px, transparent 1px);
		background-size: 40px 40px;
		color: var(--color-dark-grey);
	}
	svg {
		display: block;
		width: 100%;
		height: 100%;
	}
	.ink,
	.ink path,
	.ink rect {
		stroke: currentColor;
		stroke-width: 1.6;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.paper {
		fill: var(--color-paper);
	}
	.soft {
		stroke-opacity: 0.45;
	}
	.gold {
		stroke: var(--color-accent-deep);
		stroke-width: 2.4;
		stroke-linecap: round;
	}
	.gold.fill {
		fill: var(--color-yellow);
		stroke: var(--color-accent-deep);
	}
	.gold.dashed {
		stroke-dasharray: 4 6;
		stroke-width: 2;
	}
	.gold.dot {
		fill: var(--color-accent-deep);
		stroke: none;
	}
</style>
