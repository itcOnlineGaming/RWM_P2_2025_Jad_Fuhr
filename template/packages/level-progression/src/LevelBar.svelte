<script lang="ts">
	import { onMount } from 'svelte';

	export let currentExperience: number = 0;
	export let experiencePerLevel: number = 100;
	export let maxLevel: number = 50;
	export let showLabel: boolean = true;
	export let theme: string = 'default';
	export let onLevelUp: ((level: number) => void) | null = null;

	let currentLevel: number = 1;
	let progressPercentage: number = 0;
	let experienceInCurrentLevel: number = 0;
	let experienceNeeded: number = 0;

	function calculateLevel(): void {
		currentLevel = Math.floor(currentExperience / experiencePerLevel) + 1;
		currentLevel = Math.min(currentLevel, maxLevel);
		
		experienceInCurrentLevel = currentExperience % experiencePerLevel;
		experienceNeeded = experiencePerLevel - experienceInCurrentLevel;
		progressPercentage = (experienceInCurrentLevel / experiencePerLevel) * 100;

		if (onLevelUp && currentLevel > 1 && experienceInCurrentLevel === 0) {
			onLevelUp(currentLevel);
		}
	}

	onMount(() => {
		calculateLevel();
	});

	$: if (currentExperience !== undefined) {
		calculateLevel();
	}
</script>

<div class="level-bar {theme}">
	<div class="level-header">
		{#if showLabel}
			<span class="level-number">Level {currentLevel}</span>
			<span class="experience-text">{experienceInCurrentLevel} / {experiencePerLevel} XP</span>
		{/if}
	</div>
	
	<div class="progress-container">
		<div class="progress-bar" style="width: {progressPercentage}%"></div>
	</div>

	<div class="level-info">
		<span class="current-xp">{experienceInCurrentLevel}</span>
		<span class="separator">/</span>
		<span class="needed-xp">{experiencePerLevel}</span>
	</div>
</div>

<style>
	.level-bar {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		padding: 1rem;
		border-radius: 0.5rem;
		background-color: #f5f5f5;
	}

	.level-bar.dark {
		background-color: #1a1a1a;
		color: #ffffff;
	}

	.level-bar.gradient {
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		color: #ffffff;
	}

	.level-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 0.5rem;
	}

	.level-number {
		font-weight: 600;
		font-size: 1.125rem;
	}

	.experience-text {
		font-size: 0.875rem;
		opacity: 0.7;
	}

	.progress-container {
		width: 100%;
		height: 2rem;
		background-color: #e0e0e0;
		border-radius: 0.25rem;
		overflow: hidden;
		box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.1);
	}

	.level-bar.dark .progress-container {
		background-color: #333333;
	}

	.progress-bar {
		height: 100%;
		background: linear-gradient(90deg, #4caf50 0%, #8bc34a 100%);
		transition: width 0.3s ease;
		display: flex;
		align-items: center;
		justify-content: center;
		color: white;
		font-weight: 600;
		font-size: 0.875rem;
	}

	.level-info {
		display: flex;
		justify-content: center;
		gap: 0.5rem;
		font-size: 0.875rem;
		opacity: 0.7;
	}

	.separator {
		opacity: 0.5;
	}
</style>
