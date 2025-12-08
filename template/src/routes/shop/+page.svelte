<script lang="ts">
	import { REWARDS_BY_LEVEL, levelStore, claimedRewardsStore } from '@jadfuhr/level-progression';

	let rewardsWithLevel: Array<{ name: string; unlockedAt: number }> = [];
	let currentLevel: number = 1;
	let claimedRewards: string[] = [];

	// Subscribe to levelStore
	const unsubscribeLevelStore = levelStore.subscribe((data) => {
		currentLevel = data.level;
	});

	// Subscribe to claimedRewardsStore
	const unsubscribeClaimedRewards = claimedRewardsStore.subscribe((data) => {
		claimedRewards = data.claimedRewards;
	});

	function canClaimReward(unlockedAt: number): boolean {
		return currentLevel >= unlockedAt;
	}

	function claimReward(rewardName: string): void {
		if (!claimedRewards.includes(rewardName)) {
			claimedRewardsStore.claimReward(rewardName);
		}
	}

	$: {
		rewardsWithLevel = [];
		Object.entries(REWARDS_BY_LEVEL).forEach(([level, rewards]) => {
			rewards.forEach((reward) => {
				if (!rewardsWithLevel.find((r) => r.name === reward)) {
					rewardsWithLevel.push({
						name: reward,
						unlockedAt: parseInt(level)
					});
				}
			});
		});
		rewardsWithLevel.sort((a, b) => a.unlockedAt - b.unlockedAt);
	}
</script>

<svelte:head>
	<title>Reward Shop</title>
</svelte:head>

<div class="shop-container">
	<h1>Reward Shop</h1>
	<p>Unlock these rewards as you level up your study practice!</p>
	<p class="current-level">Current Level: <strong>{currentLevel}</strong></p>

	<div class="rewards-list">
		{#each rewardsWithLevel as item (item.name)}
			<div class="reward-item" class:locked={!canClaimReward(item.unlockedAt)} class:claimed={claimedRewards.includes(item.name)}>
				<div class="reward-header">
					<h3>{item.name.replace(/_/g, ' ')}</h3>
					<span class="unlock-level">Level {item.unlockedAt}+</span>
				</div>
				<p class="reward-description">Unlock this reward when you reach level {item.unlockedAt}</p>
				
				{#if claimedRewards.includes(item.name)}
					<button class="claim-btn claimed" disabled>
						✓ Claimed
					</button>
				{:else if canClaimReward(item.unlockedAt)}
					<button class="claim-btn available" on:click={() => claimReward(item.name)}>
						Claim Reward
					</button>
				{:else}
					<button class="claim-btn locked" disabled>
						Locked
					</button>
				{/if}
			</div>
		{/each}
	</div>
</div>

<style>
	.shop-container {
		padding: 2rem;
		max-width: 900px;
		margin: 0 auto;
	}

	h1 {
		color: #333;
		margin-bottom: 0.5rem;
	}

	p {
		color: #666;
		margin-bottom: 2rem;
	}

	.current-level {
		font-size: 1.1rem;
		color: #667eea;
		font-weight: 600;
		margin-bottom: 2rem;
	}

	.rewards-list {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
		gap: 1.5rem;
	}

	.reward-item {
		padding: 1.5rem;
		border: 2px solid #e0e0e0;
		border-radius: 0.75rem;
		background-color: #fafafa;
		transition: all 0.3s ease;
		display: flex;
		flex-direction: column;
	}

	.reward-item:hover:not(.locked) {
		border-color: #667eea;
		box-shadow: 0 4px 12px rgba(102, 126, 234, 0.1);
	}

	.reward-item.locked {
		opacity: 0.6;
		background-color: #f0f0f0;
	}

	.reward-item.claimed {
		border-color: #4caf50;
		background-color: #f1f8f5;
	}

	.reward-header {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		margin-bottom: 1rem;
		gap: 1rem;
	}

	.reward-header h3 {
		margin: 0;
		color: #333;
		font-size: 1.1rem;
		text-transform: capitalize;
	}

	.unlock-level {
		display: inline-block;
		padding: 0.25rem 0.75rem;
		background-color: #667eea;
		color: white;
		border-radius: 0.25rem;
		font-size: 0.75rem;
		font-weight: 600;
		white-space: nowrap;
	}

	.reward-description {
		margin: 0 0 1rem 0;
		color: #666;
		font-size: 0.9rem;
		line-height: 1.5;
		flex-grow: 1;
	}

	.claim-btn {
		padding: 0.75rem 1.5rem;
		border: none;
		border-radius: 0.5rem;
		font-weight: 600;
		cursor: pointer;
		transition: all 0.3s ease;
		font-size: 0.9rem;
	}

	.claim-btn.available {
		background-color: #667eea;
		color: white;
	}

	.claim-btn.available:hover {
		background-color: #5568d3;
		transform: translateY(-2px);
		box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
	}

	.claim-btn.claimed {
		background-color: #4caf50;
		color: white;
		cursor: default;
	}

	.claim-btn.locked {
		background-color: #ccc;
		color: #666;
		cursor: not-allowed;
	}
</style>
