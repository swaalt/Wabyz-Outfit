import { useState } from 'react'
import { useAuthStore } from '@/store/useAuthStore'
import { useOutfitStore } from '@/store/useOutfitStore'
import { useUIStore } from '@/store/useUIStore'
import * as FirestoreService from '@/services/firestore'
import type { Collection } from '@/models/types'

export interface UseCollectionsReturn {
  collections: Collection[]
  isLoading: boolean
  loadCollections: () => Promise<void>
  createManualCollection: (name: string, description?: string) => Promise<void>
  addOutfitToCollection: (outfitId: string, collectionId: string) => Promise<void>
  removeOutfitFromCollection: (outfitId: string, collectionId: string) => Promise<void>
  deleteCollection: (collectionId: string) => Promise<void>
  generateAutoCollections: () => Promise<void>
}

export const useCollections = (): UseCollectionsReturn => {
  const user = useAuthStore((state) => state.user)
  const [isLoading, setIsLoading] = useState(false)

  const collections = useOutfitStore((state) => state.collections)
  const setCollections = useOutfitStore((state) => state.setCollections)
  const addCollectionToStore = useOutfitStore((state) => state.addCollection)
  const updateCollectionInStore = useOutfitStore((state) => state.updateCollection)
  const removeCollectionFromStore = useOutfitStore((state) => state.removeCollection)

  const showToast = useUIStore((state) => state.showToast)

  const loadCollections = async (): Promise<void> => {
    if (!user) return
    setIsLoading(true)
    try {
      const data = await FirestoreService.getCollections(user.uid)
      setCollections(data)
    } catch (err) {
      showToast('Failed to load collections', 'error')
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  const createManualCollection = async (name: string, description?: string): Promise<void> => {
    if (!user) return
    try {
      const newColl: Omit<Collection, 'id'> = {
        uid: user.uid,
        name,
        type: 'manual',
        description,
        outfits: [],
        sortOrder: 'date',
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      const id = await FirestoreService.addCollection(user.uid, newColl)
      addCollectionToStore({ ...newColl, id })
      showToast(`Collection "${name}" created`, 'success')
    } catch (err) {
      showToast('Failed to create collection', 'error')
      console.error(err)
    }
  }

  const addOutfitToCollection = async (outfitId: string, collectionId: string): Promise<void> => {
    if (!user) return
    const coll = collections.find((c) => c.id === collectionId)
    if (!coll) return
    try {
      const updated: Collection = { ...coll, outfits: [...coll.outfits, outfitId], updatedAt: new Date() }
      await FirestoreService.updateCollection(user.uid, collectionId, { outfits: updated.outfits })
      updateCollectionInStore(collectionId, updated)
      showToast('Outfit added to collection', 'success')
    } catch (err) {
      showToast('Failed to add outfit to collection', 'error')
      console.error(err)
    }
  }

  const removeOutfitFromCollection = async (outfitId: string, collectionId: string): Promise<void> => {
    if (!user) return
    const coll = collections.find((c) => c.id === collectionId)
    if (!coll) return
    try {
      const updated: Collection = {
        ...coll,
        outfits: coll.outfits.filter((id) => id !== outfitId),
        updatedAt: new Date(),
      }
      await FirestoreService.updateCollection(user.uid, collectionId, { outfits: updated.outfits })
      updateCollectionInStore(collectionId, updated)
      showToast('Outfit removed from collection', 'success')
    } catch (err) {
      showToast('Failed to remove outfit from collection', 'error')
      console.error(err)
    }
  }

  const deleteCollection = async (collectionId: string): Promise<void> => {
    if (!user) return
    try {
      await FirestoreService.deleteCollection(user.uid, collectionId)
      removeCollectionFromStore(collectionId)
      showToast('Collection deleted', 'success')
    } catch (err) {
      showToast('Failed to delete collection', 'error')
      console.error(err)
    }
  }

  const createAutoCollection = async (
    name: string,
    outfitIds: string[],
    criteria: Collection['criteria'],
  ): Promise<void> => {
    if (!user) return
    const newColl: Omit<Collection, 'id'> = {
      uid: user.uid,
      name,
      type: 'auto',
      outfits: outfitIds,
      criteria,
      sortOrder: 'score',
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    const id = await FirestoreService.addCollection(user.uid, newColl)
    addCollectionToStore({ ...newColl, id })
  }

  const generateAutoCollections = async (): Promise<void> => {
    if (!user) return
    const allOutfits = useOutfitStore.getState().outfits

    if (allOutfits.length === 0) {
      showToast('No outfits found to generate collections from', 'info')
      return
    }

    setIsLoading(true)
    try {
      // Top Rated: outfits with score.overall >= 80
      const topRated = allOutfits.filter((o) => o.score.overall >= 80)
      if (topRated.length > 0) {
        const existing = collections.find((c) => c.name === 'Top Rated' && c.type === 'auto')
        if (!existing) {
          await createAutoCollection('Top Rated', topRated.map((o) => o.id), {
            minScore: 80,
            createdBy: 'system',
          })
        }
      }

      // By context (casual, formal, etc.)
      const contexts = [...new Set(allOutfits.map((o) => o.context).filter(Boolean))] as string[]
      for (const ctx of contexts) {
        const contextOutfits = allOutfits.filter((o) => o.context === ctx)
        if (contextOutfits.length >= 2) {
          const name = ctx.charAt(0).toUpperCase() + ctx.slice(1)
          const existing = collections.find((c) => c.name === name && c.type === 'auto')
          if (!existing) {
            await createAutoCollection(name, contextOutfits.map((o) => o.id), {
              context: ctx,
              createdBy: 'system',
            })
          }
        }
      }

      showToast('Auto collections generated', 'success')
    } catch (err) {
      showToast('Failed to generate auto collections', 'error')
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  return {
    collections,
    isLoading,
    loadCollections,
    createManualCollection,
    addOutfitToCollection,
    removeOutfitFromCollection,
    deleteCollection,
    generateAutoCollections,
  }
}
