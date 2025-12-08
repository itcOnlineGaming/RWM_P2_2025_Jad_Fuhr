import { writable } from 'svelte/store';

export interface ClaimedRewardsData {
	userId: string;
	claimedRewards: string[];
	lastUpdated: Date;
}

function createClaimedRewardsStore() {
	const { subscribe, set, update } = writable<ClaimedRewardsData>({
		userId: '',
		claimedRewards: [],
		lastUpdated: new Date()
	});

	return {
		subscribe,
		claimReward: (rewardName: string) => {
			update((data) => ({
				...data,
				claimedRewards: [...new Set([...data.claimedRewards, rewardName])],
				lastUpdated: new Date()
			}));
		},
		setUserData: (data: ClaimedRewardsData) => set(data),
		reset: () =>
			set({
				userId: '',
				claimedRewards: [],
				lastUpdated: new Date()
			})
	};
}

export const claimedRewardsStore = createClaimedRewardsStore();
