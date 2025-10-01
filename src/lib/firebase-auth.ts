import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut as firebaseSignOut, User } from 'firebase/auth';
import { auth } from './firebase';
import { prisma } from './prisma';

export interface FirebaseUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

export class FirebaseAuthService {
  // Sign in with email and password
  static async signIn(email: string, password: string): Promise<FirebaseUser> {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Sync user with Prisma database
      await this.syncUserWithDatabase(user);
      
      return {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
      };
    } catch (error) {
      console.error('Firebase sign in error:', error);
      throw error;
    }
  }

  // Create new user with email and password
  static async signUp(email: string, password: string, name?: string): Promise<FirebaseUser> {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Update display name if provided
      if (name) {
        await user.updateProfile({ displayName: name });
      }
      
      // Sync user with Prisma database
      await this.syncUserWithDatabase(user);
      
      return {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
      };
    } catch (error) {
      console.error('Firebase sign up error:', error);
      throw error;
    }
  }

  // Sign out
  static async signOut(): Promise<void> {
    try {
      await firebaseSignOut(auth);
    } catch (error) {
      console.error('Firebase sign out error:', error);
      throw error;
    }
  }

  // Get current user
  static getCurrentUser(): User | null {
    return auth.currentUser;
  }

  // Sync Firebase user with Prisma database
  private static async syncUserWithDatabase(firebaseUser: User): Promise<void> {
    try {
      // Check if user exists in Prisma database
      const existingUser = await prisma.user.findUnique({
        where: { email: firebaseUser.email! }
      });

      if (!existingUser) {
        // Create new user in Prisma database
        await prisma.user.create({
          data: {
            id: firebaseUser.uid,
            email: firebaseUser.email!,
            name: firebaseUser.displayName || null,
            image: firebaseUser.photoURL || null,
            role: 'CUSTOMER',
          }
        });
      } else {
        // Update existing user with Firebase UID
        await prisma.user.update({
          where: { email: firebaseUser.email! },
          data: {
            id: firebaseUser.uid,
            name: firebaseUser.displayName || existingUser.name,
            image: firebaseUser.photoURL || existingUser.image,
          }
        });
      }
    } catch (error) {
      console.error('Error syncing user with database:', error);
      // Don't throw error - just log it and continue
      console.log('Continuing without database sync...');
    }
  }

  // Get user from Prisma database by Firebase UID
  static async getUserFromDatabase(uid: string) {
    try {
      return await prisma.user.findUnique({
        where: { id: uid }
      });
    } catch (error) {
      console.error('Error getting user from database:', error);
      // Return null if database is not available
      return null;
    }
  }
}
