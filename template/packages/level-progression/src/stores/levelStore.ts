import { writable } from 'svelte/store';

export interface UserLevelData {
	userId: string;
	totalExperience: number;
	level: number;
	rewardsUnlocked: string[];
	lastUpdated: Date;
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
			update((data) => ({
				...data,
				totalExperience: data.totalExperience + amount,
				lastUpdated: new Date()
			}));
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
