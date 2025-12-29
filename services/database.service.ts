import { ref, set, get, update } from 'firebase/database';
import { database } from '../config/firebase';

export interface UserProfile {
    email: string;
    fullName: string;
    profilePhotoURL?: string;
    gender?: string;
    dateOfBirth?: string;
    country?: string;
    location?: string;
    createdAt: number;
    stats: {
        shlokasCount: number;
        daysStreak: number;
        favoritesCount: number;
    };
}

class DatabaseService {
    /**
     * Create a new user profile in Realtime Database
     */
    async createUserProfile(userId: string, data: Omit<UserProfile, 'createdAt' | 'stats'>): Promise<void> {
        try {
            const userRef = ref(database, `users/${userId}`);
            const userProfile: UserProfile = {
                ...data,
                createdAt: Date.now(),
                stats: {
                    shlokasCount: 0,
                    daysStreak: 0,
                    favoritesCount: 0,
                },
            };
            await set(userRef, userProfile);
        } catch (error: any) {
            throw new Error(`Failed to create user profile: ${error.message}`);
        }
    }

    /**
     * Get user profile from Realtime Database
     */
    async getUserProfile(userId: string): Promise<UserProfile | null> {
        try {
            const userRef = ref(database, `users/${userId}`);
            const snapshot = await get(userRef);

            if (snapshot.exists()) {
                return snapshot.val() as UserProfile;
            }
            return null;
        } catch (error: any) {
            throw new Error(`Failed to get user profile: ${error.message}`);
        }
    }

    /**
     * Update user profile in Realtime Database
     */
    async updateUserProfile(userId: string, data: Partial<UserProfile>): Promise<void> {
        try {
            const userRef = ref(database, `users/${userId}`);
            await update(userRef, data);
        } catch (error: any) {
            throw new Error(`Failed to update user profile: ${error.message}`);
        }
    }

    /**
     * Update user stats
     */
    async updateUserStats(userId: string, stats: Partial<UserProfile['stats']>): Promise<void> {
        try {
            const statsRef = ref(database, `users/${userId}/stats`);
            await update(statsRef, stats);
        } catch (error: any) {
            throw new Error(`Failed to update user stats: ${error.message}`);
        }
    }
}

export default new DatabaseService();
