import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import { User } from 'firebase/auth';
import authService from '../services/auth.service';
import databaseService, { UserProfile } from '../services/database.service';

interface AuthContextType {
    user: User | null;
    userProfile: UserProfile | null;
    loading: boolean;
    signUp: (email: string, password: string, fullName: string) => Promise<void>;
    signIn: (email: string, password: string) => Promise<void>;
    signOut: () => Promise<void>;
    updateProfile: (data: Partial<UserProfile>) => Promise<void>;
    refreshUserProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Listen to authentication state changes
        const unsubscribe = authService.onAuthStateChanged(async (firebaseUser) => {
            setUser(firebaseUser);

            if (firebaseUser) {
                // Fetch user profile from database
                try {
                    const profile = await databaseService.getUserProfile(firebaseUser.uid);
                    setUserProfile(profile);
                } catch (error) {
                    console.error('Error fetching user profile:', error);
                }
            } else {
                setUserProfile(null);
            }

            setLoading(false);
        });

        return unsubscribe;
    }, []);

    const signUp = async (email: string, password: string, fullName: string) => {
        try {
            setLoading(true);
            const userCredential = await authService.signUp(email, password);

            // Create user profile in database
            await databaseService.createUserProfile(userCredential.user.uid, {
                email,
                fullName,
            });

            // Fetch the newly created profile
            const profile = await databaseService.getUserProfile(userCredential.user.uid);
            setUserProfile(profile);
        } catch (error) {
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const signIn = async (email: string, password: string) => {
        try {
            setLoading(true);
            await authService.signIn(email, password);
            // User profile will be fetched by onAuthStateChanged
        } catch (error) {
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const signOut = async () => {
        try {
            setLoading(true);
            await authService.signOut();
            setUserProfile(null);
        } catch (error) {
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const updateProfile = async (data: Partial<UserProfile>) => {
        if (!user) throw new Error('No user logged in');
        try {
            setLoading(true);
            await databaseService.updateUserProfile(user.uid, data);
            // Refresh user profile
            const profile = await databaseService.getUserProfile(user.uid);
            setUserProfile(profile);
        } catch (error) {
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const refreshUserProfile = async () => {
        if (!user) return;
        try {
            const profile = await databaseService.getUserProfile(user.uid);
            setUserProfile(profile);
        } catch (error) {
            console.error('Error refreshing user profile:', error);
        }
    };

    const value = {
        user,
        userProfile,
        loading,
        signUp,
        signIn,
        signOut,
        updateProfile,
        refreshUserProfile,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
