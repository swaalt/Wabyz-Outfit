import { create } from 'zustand'
import type { Garment, Outfit, Collection, AvatarConfig } from '@/models/types'

/**
 * Outfit Store
 * Manages outfit data cache (closet, outfits, collections, avatarConfig)
 * Acts as a local cache layer for Firestore data
 */

export interface OutfitStore {
  // State
  closet: Garment[]
  outfits: Outfit[]
  collections: Collection[]
  avatarConfig: AvatarConfig | null

  // Closet actions
  setCloset: (garments: Garment[]) => void
  addGarment: (garment: Garment) => void
  removeGarment: (garmentId: string) => void

  // Outfit actions
  setOutfits: (outfits: Outfit[]) => void
  addOutfit: (outfit: Outfit) => void
  updateOutfit: (outfitId: string, outfit: Outfit) => void
  removeOutfit: (outfitId: string) => void

  // Collection actions
  setCollections: (collections: Collection[]) => void
  addCollection: (collection: Collection) => void
  updateCollection: (collectionId: string, collection: Collection) => void
  removeCollection: (collectionId: string) => void

  // Avatar actions
  setAvatarConfig: (config: AvatarConfig) => void
}

export const useOutfitStore = create<OutfitStore>((set) => ({
  // Initial state
  closet: [],
  outfits: [],
  collections: [],
  avatarConfig: null,

  // Closet actions
  setCloset: (garments: Garment[]) => {
    set({ closet: garments })
  },

  addGarment: (garment: Garment) => {
    set((state) => ({
      closet: [...state.closet, garment],
    }))
  },

  removeGarment: (garmentId: string) => {
    set((state) => ({
      closet: state.closet.filter((garment) => garment.id !== garmentId),
    }))
  },

  // Outfit actions
  setOutfits: (outfits: Outfit[]) => {
    set({ outfits })
  },

  addOutfit: (outfit: Outfit) => {
    set((state) => ({
      outfits: [...state.outfits, outfit],
    }))
  },

  updateOutfit: (outfitId: string, outfit: Outfit) => {
    set((state) => ({
      outfits: state.outfits.map((o) => (o.id === outfitId ? outfit : o)),
    }))
  },

  removeOutfit: (outfitId: string) => {
    set((state) => ({
      outfits: state.outfits.filter((outfit) => outfit.id !== outfitId),
    }))
  },

  // Collection actions
  setCollections: (collections: Collection[]) => {
    set({ collections })
  },

  addCollection: (collection: Collection) => {
    set((state) => ({
      collections: [...state.collections, collection],
    }))
  },

  updateCollection: (collectionId: string, collection: Collection) => {
    set((state) => ({
      collections: state.collections.map((c) =>
        c.id === collectionId ? collection : c
      ),
    }))
  },

  removeCollection: (collectionId: string) => {
    set((state) => ({
      collections: state.collections.filter(
        (collection) => collection.id !== collectionId
      ),
    }))
  },

  // Avatar actions
  setAvatarConfig: (config: AvatarConfig) => {
    set({ avatarConfig: config })
  },
}))
