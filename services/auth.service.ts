import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut as firebaseSignOut,
    onAuthStateChanged,
    User,
    UserCredential,
} from 'firebase/auth';
import { auth } from '../config/firebase';

export interface AuthUser {
    uid: string;
    email: string | null;
    displayName: string | null;
}

class AuthService {
    /**
     * Sign up a new user with email and password
     */
    async signUp(email: string, password: string): Promise<UserCredential> {
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            return userCredential;
        } catch (error: any) {
            throw this.handleAuthError(error);
        }
    }

    /**
     * Sign in an existing user with email and password
     */
    async signIn(email: string, password: string): Promise<UserCredential> {
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            return userCredential;
        } catch (error: any) {
            throw this.handleAuthError(error);
        }
    }

    /**
     * Sign out the current user
     */
    async signOut(): Promise<void> {
        try {
            await firebaseSignOut(auth);
        } catch (error: any) {
            throw this.handleAuthError(error);
        }
    }

    /**
     * Get the current authenticated user
     */
    getCurrentUser(): User | null {
        return auth.currentUser;
    }

    /**
     * Listen to authentication state changes
     */
    onAuthStateChanged(callback: (user: User | null) => void): () => void {
        return onAuthStateChanged(auth, callback);
    }

    /**
     * Handle Firebase auth errors and return user-friendly messages
     */
    private handleAuthError(error: any): Error {
        let message = 'An error occurred. Please try again.';

        switch (error.code) {
            case 'auth/email-already-in-use':
                message = 'This email is already registered.';
                break;
            case 'auth/invalid-email':
                message = 'Invalid email address.';
                break;
            case 'auth/weak-password':
                message = 'Password should be at least 6 characters.';
                break;
            case 'auth/user-not-found':
                message = 'No account found with this email.';
                break;
            case 'auth/wrong-password':
                message = 'Incorrect password.';
                break;
            case 'auth/too-many-requests':
                message = 'Too many attempts. Please try again later.';
                break;
            case 'auth/network-request-failed':
                message = 'Network error. Please check your connection.';
                break;
            default:
                message = error.message || message;
        }

        return new Error(message);
    }
}

export default new AuthService();
