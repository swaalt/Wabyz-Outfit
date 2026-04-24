import { create } from 'zustand'
import { auth } from '@/config/firebase'
import { onAuthStateChanged, signOut, User } from 'firebase/auth'
import type { UserProfile } from '@/models/types'

/**
 * Authentication Store
 * Manages user authentication state and profile information
 */

export interface AuthStore {
  // State
  user: User | null
  profile: UserProfile | null
  isLoading: boolean
  error: string | null

  // Actions
  initAuth: () => void
  signInWithGoogle: () => Promise<void>
  signOut: () => Promise<void>
  setProfile: (profile: UserProfile) => void
}

export const useAuthStore = create<AuthStore>((set) => ({
  // Initial state
  user: null,
  profile: null,
  isLoading: true,
  error: null,

  // Initialize auth listener
  initAuth: () => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        set({ user, isLoading: false })
      } else {
        set({ user: null, isLoading: false })
      }
    })
  },

  // Sign in with Google (TODO: stub for now)
  signInWithGoogle: async () => {
    set({ isLoading: true, error: null })
    try {
      // TODO: Implement Google Sign-In with GoogleAuthProvider
      // This is a stub - will be implemented in later tasks
      set({ isLoading: false })
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to sign in'
      set({ error: errorMessage, isLoading: false })
      throw error
    }
  },

  // Sign out
  signOut: async () => {
    try {
      await signOut(auth)
      set({ user: null, profile: null, error: null })
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to sign out'
      set({ error: errorMessage })
      throw error
    }
  },

  // Set user profile
  setProfile: (profile: UserProfile) => {
    set({ profile })
  },
}))
