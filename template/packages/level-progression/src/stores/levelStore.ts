import { writable } from 'svelte/store';

export interface UserLevelData {
	userId: string;
	totalExperience: number;
	level: number;
	rewardsUnlocked: string[];
	lastUpdated: Date;
}

// Rewards mapping
export const REWARDS_BY_LEVEL: Record<number, string[]> = {
	1: [],
	5: ['basic_avatar'],
	10: ['custom_theme', 'badge_starter'],
	15: ['reward_multiplier_1_2x'],
	20: ['badge_achiever', 'profile_border'],
	30: ['reward_multiplier_1_5x', 'exclusive_avatar'],
	40: ['badge_master', 'ultimate_profile_border'],
	50: ['legendary_status', 'all_rewards']
};

export function getRewardUnlockLevel(level: number): string[] {
	let unlockedRewards: string[] = [];
	for (const [requiredLevel, rewards] of Object.entries(REWARDS_BY_LEVEL)) {
		if (level >= parseInt(requiredLevel)) {
			unlockedRewards = [...unlockedRewards, ...rewards];
		}
	}
	return unlockedRewards;
}

function createLevelStore() {
	const { subscribe, set, update } = writable<UserLevelData>({
		userId: '',
		totalExperience: 0,
		level: 1,
		rewardsUnlocked: [],
		lastUpdated: new Date()
	});

	return {
		subscribe,
		addExperience: (amount: number) => {
			update((data) => {
				const newTotal = data.totalExperience + amount;
				const newLevel = Math.floor(newTotal / 100) + 1;
				const unlocked = getRewardUnlockLevel(newLevel);

				return {
					...data,
					totalExperience: newTotal,
					level: newLevel,
					rewardsUnlocked: unlocked,
					lastUpdated: new Date()
				};
			});
		},
		setUserData: (data: UserLevelData) => set(data),
		reset: () =>
			set({
				userId: '',
				totalExperience: 0,
				level: 1,
				rewardsUnlocked: [],
				lastUpdated: new Date()
			})
	};
}

export const levelStore = createLevelStore();
