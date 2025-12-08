<script lang="ts">
	import { LevelBar, levelStore, claimedRewardsStore, getRewardUnlockLevel } from '@jadfuhr/level-progression';
	import { calculateExperienceGain } from '$lib/analytics/sessionAnalytics';
	import type { SessionData } from '$lib/analytics/sessionAnalytics';

	let currentXP: number = 250;
	let currentLevel: number = 1;
	let unlockedRewards: string[] = [];

	// Subscribe to the store
	const unsubscribe = levelStore.subscribe((data) => {
		currentXP = data.totalExperience;
		currentLevel = data.level;
		unlockedRewards = data.rewardsUnlocked;
	});

	const demoSessions: SessionData[] = [
		{ duration: 30, isComplete: true, sessionsCompleted: 1, starsEarned: 2 },
		{ duration: 45, isComplete: true, sessionsCompleted: 2, starsEarned: 3 },
		{ duration: 20, isComplete: false, sessionsCompleted: 2, starsEarned: 1 }
	];

	function simulateSession(session: SessionData): void {
		const xp = calculateExperienceGain(session);
		levelStore.addExperience(xp);
	}

	function restartDemo(): void {
		levelStore.reset();
		claimedRewardsStore.reset();
	}

	$: currentLevel = Math.floor(currentXP / 100) + 1;
	$: unlockedRewards = getRewardUnlockLevel(currentLevel);
</script>

<svelte:head>
	<title>Level Progression Demo</title>
</svelte:head>

<div class="demo-container">
	<div class="demo-header">
		<h1>Level Progression Demo</h1>
		<button class="restart-btn" on:click={restartDemo}>
			↻ Restart Demo
		</button>
	</div>
	<p>This is a standalone demo of the level progression component.</p>

	<div class="level-display">
		<LevelBar currentExperience={currentXP} theme="gradient" showLabel={true} />
	</div>

	<div class="session-simulator">
		<h2>Simulate Study Sessions</h2>
		{#each demoSessions as session, index (index)}
			<div class="session-card">
				<div class="session-info">
					<p><strong>Session {index + 1}</strong></p>
					<p>Duration: {session.duration} min</p>
					<p>Status: {session.isComplete ? '✅ Complete' : '❌ Incomplete'}</p>
					<p>Stars: {session.starsEarned}</p>
				</div>
				<button on:click={() => simulateSession(session)}>
					Simulate & Earn XP
				</button>
			</div>
		{/each}
	</div>

	<div class="rewards-section">
		<h2>Unlocked Rewards (Level {currentLevel})</h2>
		<div class="rewards-grid">
			{#if unlockedRewards && unlockedRewards.length > 0}
				{#each unlockedRewards as reward (reward)}
					<div class="reward-badge">{reward}</div>
				{/each}
			{:else}
				<p>No rewards unlocked yet. Keep leveling up!</p>
			{/if}
		</div>
	</div>
</div>

<style>
	.demo-container {
		padding: 2rem;
		max-width: 800px;
		margin: 0 auto;
	}

	.demo-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 1rem;
		gap: 1rem;
	}

	.demo-header h1 {
		margin: 0;
	}

	.restart-btn {
		padding: 0.5rem 1rem;
		background-color: #ff6b6b;
		color: white;
		border: none;
		border-radius: 0.25rem;
		cursor: pointer;
		white-space: nowrap;
		font-weight: 600;
		transition: background-color 0.3s ease;
	}

	.restart-btn:hover {
		background-color: #ff5252;
	}

	.level-display {
		margin: 2rem 0;
	}

	.session-simulator {
		margin: 2rem 0;
	}

	.session-card {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 1rem;
		margin: 1rem 0;
		border: 1px solid #ddd;
		border-radius: 0.5rem;
		background-color: #f9f9f9;
	}

	.session-info {
		flex: 1;
	}

	.session-info p {
		margin: 0.25rem 0;
		font-size: 0.875rem;
	}

	.session-card button {
		padding: 0.5rem 1rem;
		background-color: #667eea;
		color: white;
		border: none;
		border-radius: 0.25rem;
		cursor: pointer;
		white-space: nowrap;
		margin-left: 1rem;
	}

	.session-card button:hover {
		background-color: #5568d3;
	}

	.rewards-section {
		margin: 2rem 0;
		padding: 1rem;
		background-color: #f5f5f5;
		border-radius: 0.5rem;
	}

	.rewards-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
		gap: 1rem;
		margin-top: 1rem;
	}

	.reward-badge {
		padding: 0.75rem;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		color: white;
		border-radius: 0.5rem;
		text-align: center;
		font-size: 0.875rem;
		font-weight: 600;
	}
</style>
