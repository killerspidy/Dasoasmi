import { ref, set, get, update, remove, query, orderByChild } from 'firebase/database';
import { database } from '../config/firebase';

export interface Shloka {
    id: string;
    userId: string;
    sanskrit: string;
    transliteration: string;
    translation: string;
    meaning?: string;
    source: string;
    tags: string[];
    isFavorite: boolean;
    createdAt: number;
    updatedAt: number;
}

class ShlokaService {
    /**
     * Create a new shloka
     */
    async createShloka(userId: string, data: Omit<Shloka, 'id' | 'userId' | 'createdAt' | 'updatedAt' | 'isFavorite'>): Promise<string> {
        try {
            const shlokaId = Date.now().toString();
            const shlokaRef = ref(database, `shlokas/${userId}/${shlokaId}`);

            const shloka: Shloka = {
                ...data,
                id: shlokaId,
                userId,
                isFavorite: false,
                createdAt: Date.now(),
                updatedAt: Date.now(),
            };

            await set(shlokaRef, shloka);

            // Update user stats
            const statsRef = ref(database, `users/${userId}/stats`);
            const statsSnapshot = await get(statsRef);
            const currentStats = statsSnapshot.val() || { shlokasCount: 0 };
            await update(statsRef, {
                shlokasCount: (currentStats.shlokasCount || 0) + 1,
            });

            return shlokaId;
        } catch (error: any) {
            throw new Error(`Failed to create shloka: ${error.message}`);
        }
    }

    /**
     * Get a single shloka
     */
    async getShloka(userId: string, shlokaId: string): Promise<Shloka | null> {
        try {
            const shlokaRef = ref(database, `shlokas/${userId}/${shlokaId}`);
            const snapshot = await get(shlokaRef);

            if (snapshot.exists()) {
                return snapshot.val() as Shloka;
            }
            return null;
        } catch (error: any) {
            throw new Error(`Failed to get shloka: ${error.message}`);
        }
    }

    /**
     * Get all shlokas for a user
     */
    async getAllShlokas(userId: string): Promise<Shloka[]> {
        try {
            const shlokasRef = ref(database, `shlokas/${userId}`);
            const snapshot = await get(shlokasRef);

            if (snapshot.exists()) {
                const shlokasObj = snapshot.val();
                return Object.values(shlokasObj) as Shloka[];
            }
            return [];
        } catch (error: any) {
            throw new Error(`Failed to get shlokas: ${error.message}`);
        }
    }

    /**
     * Update a shloka
     */
    async updateShloka(userId: string, shlokaId: string, data: Partial<Omit<Shloka, 'id' | 'userId' | 'createdAt'>>): Promise<void> {
        try {
            const shlokaRef = ref(database, `shlokas/${userId}/${shlokaId}`);
            await update(shlokaRef, {
                ...data,
                updatedAt: Date.now(),
            });
        } catch (error: any) {
            throw new Error(`Failed to update shloka: ${error.message}`);
        }
    }

    /**
     * Delete a shloka
     */
    async deleteShloka(userId: string, shlokaId: string): Promise<void> {
        try {
            const shlokaRef = ref(database, `shlokas/${userId}/${shlokaId}`);

            // Check if it was a favorite before deleting
            const snapshot = await get(shlokaRef);
            const shloka = snapshot.val() as Shloka;
            const wasFavorite = shloka?.isFavorite || false;

            await remove(shlokaRef);

            // Update user stats
            const statsRef = ref(database, `users/${userId}/stats`);
            const statsSnapshot = await get(statsRef);
            const currentStats = statsSnapshot.val() || { shlokasCount: 0, favoritesCount: 0 };

            const updates: any = {
                shlokasCount: Math.max((currentStats.shlokasCount || 0) - 1, 0),
            };

            if (wasFavorite) {
                updates.favoritesCount = Math.max((currentStats.favoritesCount || 0) - 1, 0);
            }

            await update(statsRef, updates);
        } catch (error: any) {
            throw new Error(`Failed to delete shloka: ${error.message}`);
        }
    }

    /**
     * Toggle favorite status
     */
    async toggleFavorite(userId: string, shlokaId: string): Promise<boolean> {
        try {
            const shlokaRef = ref(database, `shlokas/${userId}/${shlokaId}`);
            const snapshot = await get(shlokaRef);

            if (!snapshot.exists()) {
                throw new Error('Shloka not found');
            }

            const shloka = snapshot.val() as Shloka;
            const newFavoriteStatus = !shloka.isFavorite;

            await update(shlokaRef, {
                isFavorite: newFavoriteStatus,
                updatedAt: Date.now(),
            });

            // Update user stats
            const statsRef = ref(database, `users/${userId}/stats`);
            const statsSnapshot = await get(statsRef);
            const currentStats = statsSnapshot.val() || { favoritesCount: 0 };

            await update(statsRef, {
                favoritesCount: newFavoriteStatus
                    ? (currentStats.favoritesCount || 0) + 1
                    : Math.max((currentStats.favoritesCount || 0) - 1, 0),
            });

            return newFavoriteStatus;
        } catch (error: any) {
            throw new Error(`Failed to toggle favorite: ${error.message}`);
        }
    }

    /**
     * Search shlokas by text or tags
     */
    async searchShlokas(userId: string, query: string): Promise<Shloka[]> {
        try {
            const allShlokas = await this.getAllShlokas(userId);
            const lowerQuery = query.toLowerCase();

            return allShlokas.filter(shloka =>
                shloka.sanskrit.toLowerCase().includes(lowerQuery) ||
                shloka.transliteration.toLowerCase().includes(lowerQuery) ||
                shloka.translation.toLowerCase().includes(lowerQuery) ||
                shloka.source.toLowerCase().includes(lowerQuery) ||
                shloka.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
            );
        } catch (error: any) {
            throw new Error(`Failed to search shlokas: ${error.message}`);
        }
    }

    /**
     * Get favorite shlokas
     */
    async getFavoriteShlokas(userId: string): Promise<Shloka[]> {
        try {
            const allShlokas = await this.getAllShlokas(userId);
            return allShlokas.filter(shloka => shloka.isFavorite);
        } catch (error: any) {
            throw new Error(`Failed to get favorite shlokas: ${error.message}`);
        }
    }
}

export default new ShlokaService();
