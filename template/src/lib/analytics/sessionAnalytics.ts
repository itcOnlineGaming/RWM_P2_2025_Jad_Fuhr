export interface SessionData {
    duration: number; // in minutes
    isComplete: boolean;
    sessionsCompleted: number;
    starsEarned: number;
}

// expose a single source of truth for rewards mapping so the Shop UI can list all items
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

export function calculateExperienceGain(session: SessionData): number {
    let xp = 0;

    // Base XP for session duration (1 XP per minute)
    xp += session.duration;

    // Bonus XP for completed sessions
    if (session.isComplete) {
        xp += Math.floor(session.duration * 0.2); // 20% bonus
    }

    // Bonus XP based on consecutive completed sessions
    if (session.sessionsCompleted > 0) {
        xp += Math.min(session.sessionsCompleted * 5, 50); // Capped at 50
    }

    // Bonus XP for stars earned
    if (session.starsEarned > 0) {
        xp += session.starsEarned * 10;
    }

    return Math.floor(xp);
}

export function getRewardUnlockLevel(level: number): string[] {
    let unlockedRewards: string[] = [];
    for (const [requiredLevel, rewards] of Object.entries(REWARDS_BY_LEVEL)) {
        if (level >= parseInt(requiredLevel)) {
            unlockedRewards = [...unlockedRewards, ...rewards];
        }
    }
    return unlockedRewards;
}
