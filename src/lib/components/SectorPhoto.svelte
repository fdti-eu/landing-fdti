<script lang="ts">
	interface Props {
		src: string;
		class?: string;
		loading?: 'lazy' | 'eager';
		fetchpriority?: 'high' | 'low' | 'auto';
	}

	let { src, class: className = '', loading, fetchpriority }: Props = $props();
</script>

<!-- Sector overview photograph rendered as an anthracite and gold duotone. -->
<div class="sector-photo {className}" aria-hidden="true">
	<img {src} alt="" width="1200" height="800" {loading} {fetchpriority} />
</div>

<style>
	.sector-photo {
		position: relative;
		overflow: hidden;
		isolation: isolate;
		background: linear-gradient(135deg, #e7c27a, #c99a3a);
	}
	.sector-photo img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		filter: grayscale(1) contrast(1.08) brightness(1.05);
		mix-blend-mode: multiply;
	}
	.sector-photo::after {
		content: '';
		position: absolute;
		inset: 0;
		background: var(--color-dark-grey);
		mix-blend-mode: lighten;
		pointer-events: none;
	}
</style>
