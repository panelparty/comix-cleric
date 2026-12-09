<script>
	// Assets
  import offline_logo from '$lib/assets/branding/logo-full.svg';
</script>

<!-- Offline page container -->
<div class="offline-container">
	<!-- Background decoration -->
	<div class="offline-backdrop">
		<!-- Panelope graphic -->
		<img src={offline_logo} alt="" class="backdrop-image">
	</div>

	<!-- Information -->
	<div class="offline-info">
		<h1 class="offline-info-heading">Database Connection Lost</h1>
		<p class="offline-info-message">Please try again in a few seconds.</p>
	</div>

	<!-- Simple "reload page" button -->
	<button class="btn-lg preset-filled-primary-500 rounded-md" onclick={location.reload()}><i class="ph-bold ph-arrow-clockwise"></i> Try Again</button>
	
	<!--  -->
	<div class="max-w-xl border border-success-200-800! bg-success-50-950 text-success-700-300 p-4 rounded-xl">
		<p class="font-bold">Tips:</p>
		<ul class="list-disc list-inside text-sm px-2">
			<li>If you are self-hosting, check your server/Docker logs for details.</li>
			<li>If you are on a paid hosting plan, be sure to check your email for setup instructions.</li>
		</ul>
	</div>

	<!-- Troubleshooting -->
	<p class="offline-docs">If the issue persists, please refer to the <a href="https://comixcleric.com/docs/comix-cleric/troubleshooting" target="_blank" class="anchor">troubleshooting</a> documentation or get support in the Comix Cleric Discord.</p>
</div>

<!-- Local styles -->
<style>

	.offline-container {
		height: 100%;
		display: flex;
		padding: calc(var(--spacing) * 4);
		flex-direction: column;
		gap: calc(var(--spacing) * 8);
		align-items: center;
		justify-content: center;
		overflow-y: auto;
	}

	.offline-backdrop {
		position: absolute;
		inset: 0;
		display: grid;
		place-content: center;
		padding: calc(var(--spacing) * 4);
		z-index: -1;

		@media (width >= 48rem) {
			padding: calc(var(--spacing) * 8);
		}
	}

	.offline-info-heading {
		line-height: var(--leading-tighter);
	}

	.backdrop-image {
		display: block;
		width: 100%;
		height: auto;
		margin: 0 auto;
		opacity: 20%;
	}

	.offline-info {
		text-align: center;
	}

	.offline-info-message {
		font-size: var(--text-xl);
		font-weight: 500;
	}

	.offline-docs {
		max-width: var(--container-md);
		margin-inline: auto;
		font-size: var(--text-sm);
		text-align: center;
		font-weight: 500;
	}

</style>