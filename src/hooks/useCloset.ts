import { useAuthStore } from '@/store/useAuthStore'
import { useOutfitStore } from '@/store/useOutfitStore'
import { useUIStore } from '@/store/useUIStore'
import * as FirestoreService from '@/services/firestore'
import * as StorageService from '@/services/storage'
import { classifyGarment } from '@/services/gemini'
import type { Garment } from '@/models/types'

export interface UseClosetReturn {
  garments: Garment[]
  isLoading: boolean
  loadCloset: () => Promise<void>
  uploadGarment: (file: File) => Promise<void>
  deleteGarment: (garmentId: string) => Promise<void>
}

export const useCloset = (): UseClosetReturn => {
  const user = useAuthStore((state) => state.user)
  const uid = user?.uid ?? ''

  const garments = useOutfitStore((state) => state.closet)
  const setCloset = useOutfitStore((state) => state.setCloset)
  const addGarment = useOutfitStore((state) => state.addGarment)
  const removeGarmentFromStore = useOutfitStore((state) => state.removeGarment)

  const isLoadingCloset = useUIStore((state) => state.isLoadingCloset)
  const setLoadingCloset = useUIStore((state) => state.setLoadingCloset)
  const showToast = useUIStore((state) => state.showToast)

  const loadCloset = async (): Promise<void> => {
    if (!uid) return
    setLoadingCloset(true)
    try {
      const data = await FirestoreService.getCloset(uid)
      setCloset(data)
    } catch (err) {
      showToast('Failed to load closet', 'error')
    } finally {
      setLoadingCloset(false)
    }
  }

  const uploadGarment = async (file: File): Promise<void> => {
    if (!uid) return

    const garmentId = Date.now().toString()

    // 1. Upload image to Storage
    const imageUrl = await StorageService.uploadGarmentImage(uid, garmentId, file)

    // 2. Classify with Gemini
    const geminiData = await classifyGarment(imageUrl)

    // 3. Build Garment object
    const garmentData: Omit<Garment, 'id'> = {
      uid,
      imageUrl,
      type: geminiData.type,
      color: geminiData.color,
      category: geminiData.category as Garment['category'],
      season: geminiData.season as Garment['season'],
      occasions: geminiData.occasions,
      tags: [],
      geminiAnalysis: geminiData,
      addedAt: new Date(),
      stats: {
        timesUsed: 0,
      },
    }

    // 4. Save to Firestore
    const newId = await FirestoreService.addGarment(uid, garmentData)

    // 5. Add to local store
    addGarment({ ...garmentData, id: newId })
  }

  const deleteGarment = async (garmentId: string): Promise<void> => {
    if (!uid) return
    await FirestoreService.deleteGarment(uid, garmentId)
    await StorageService.deleteGarmentImage(uid, garmentId)
    removeGarmentFromStore(garmentId)
  }

  return {
    garments,
    isLoading: isLoadingCloset,
    loadCloset,
    uploadGarment,
    deleteGarment,
  }
}
