<script>
	import { levelStore } from '@jadfuhr/level-progression';
	import { calculateExperienceGain } from '$lib/analytics/sessionAnalytics';

	let sessionData = {
		duration: 45,
		isComplete: true,
		sessionsCompleted: 5,
		starsEarned: 3
	};

	function handleSessionComplete() {
		const xpGain = calculateExperienceGain(sessionData);
		levelStore.addExperience(xpGain);
		// Show toast notification
	}
</script>

<div class="analytics-container">
	<h1>Session Analytics</h1>
	<!-- ...existing analytics display... -->
	
	<button on:click={handleSessionComplete} class="complete-btn">
		Complete Session & Earn XP
	</button>
</div>

<style>
	.complete-btn {
		padding: 0.75rem 1.5rem;
		background-color: #4caf50;
		color: white;
		border: none;
		border-radius: 0.25rem;
		cursor: pointer;
		font-weight: 600;
	}
</style>
