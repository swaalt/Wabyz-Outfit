import { useOutfitStore } from '@/store/useOutfitStore'
import { useAuthStore } from '@/store/useAuthStore'
import * as FirestoreService from '@/services/firestore'
import type { AvatarConfig } from '@/models/types'

interface UseAvatarReturn {
  avatarConfig: AvatarConfig | null
  loadAvatarConfig: () => Promise<void>
  saveAvatarConfig: (config: AvatarConfig) => Promise<void>
  defaultConfig: AvatarConfig
}

export const useAvatar = (): UseAvatarReturn => {
  const { user } = useAuthStore()
  const { avatarConfig, setAvatarConfig } = useOutfitStore()

  const defaultConfig: AvatarConfig = {
    gender: 'neutral',
    skinTone: 'medium',
    hairColor: 'black',
    hairStyle: 'short',
    eyes: 'brown',
    style: 'minimal',
    mode2D: true,
    mode3DEnabled: false,
    lastUpdatedAt: new Date(),
  }

  const loadAvatarConfig = async () => {
    if (!user) return
    const config = await FirestoreService.getAvatarConfig(user.uid)
    setAvatarConfig(config ?? defaultConfig)
  }

  const saveAvatarConfig = async (config: AvatarConfig) => {
    if (!user) return
    await FirestoreService.setAvatarConfig(user.uid, config)
    setAvatarConfig(config)
  }

  return { avatarConfig, loadAvatarConfig, saveAvatarConfig, defaultConfig }
}
