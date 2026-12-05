<script>
	// Props
	let {
		headingLevel = "h2",
		heading,
		headingBefore,
		headingAfter,
		children,
		class: className,
		headingClasses,
		color,
		...restProps
	} = $props();
</script>

<!-- Heading group -->
<hgroup class="section-heading__group {className}" data-color={color}>
	<!-- Heading -->
	<h2 class="{headingLevel} section-heading__heading {headingClasses}" {...restProps}>
		{headingBefore}
		{heading}
		{headingAfter}
	</h2>
	
	<!-- Render nested elements -->
	{@render children?.()}
</hgroup>

<!-- Local styles -->
<style>
	.section-heading__group {
		display: flex;
		flex-direction: column;
	}

	.section-heading__heading {
		text-align: center;
		text-decoration: underline;
		text-decoration-color: transparent;
		line-height: var(--leading-tight);
		display: inline-flex;
		align-items: center;
		gap: calc(var(--spacing) * 2);

		@media (width >= 48rem) {
			text-align: left;
			line-height: var(--leading-tight);
		}
	}
	
	.section-heading__group[data-color="primary"] {
		color: var(--color-primary-950-50);
		text-decoration-color: var(--color-primary-500);
	}
	.section-heading__group[data-color="secondary"] {
		color: var(--color-secondary-950-50);
		text-decoration-color: var(--color-secondary-500);
	}
	.section-heading__group[data-color="tertiary"] {
		color: var(--color-tertiary-950-50);
		text-decoration-color: var(--color-tertiary-500);
	}
	.section-heading__group[data-color="success"] {
		color: var(--color-success-950-50);
		text-decoration-color: var(--color-success-500);
	}
	.section-heading__group[data-color="warning"] {
		color: var(--color-warning-950-50);
		text-decoration-color: var(--color-warning-500);
	}
	.section-heading__group[data-color="error"] {
		color: var(--color-error-950-50);
		text-decoration-color: var(--color-error-500);
	}
	.section-heading__group[data-color="surface"] {
		color: var(--color-surface-950-50);
		text-decoration-color: var(--color-surface-500);
	}
</style>