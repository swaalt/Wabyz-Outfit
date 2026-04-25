import { useEffect, useState } from 'react'
import { useAvatar } from '@/hooks/useAvatar'
import { AvatarRenderer } from '@/components/AvatarRenderer'
import type { AvatarConfig } from '@/models/types'

const AvatarPage = () => {
  const { avatarConfig, loadAvatarConfig, saveAvatarConfig, defaultConfig } = useAvatar()
  const [localConfig, setLocalConfig] = useState<AvatarConfig>(avatarConfig ?? defaultConfig)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    loadAvatarConfig()
  }, [])

  useEffect(() => {
    if (avatarConfig) setLocalConfig(avatarConfig)
  }, [avatarConfig])

  const updateConfig = (updates: Partial<AvatarConfig>) => {
    setLocalConfig((prev) => ({ ...prev, ...updates }))
  }

  const handleSave = async () => {
    await saveAvatarConfig({ ...localConfig, lastUpdatedAt: new Date() })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="page-container">
      <h1 className="text-2xl font-bold mb-6">My Avatar</h1>

      {/* Preview */}
      <div className="flex justify-center mb-8">
        <AvatarRenderer config={localConfig} size={180} />
      </div>

      {/* Editor */}
      <div className="space-y-6">
        {/* Género */}
        <div>
          <label className="text-sm font-semibold block mb-2">Style</label>
          <div className="flex gap-2">
            {(['neutral', 'masculine', 'feminine'] as const).map((g) => (
              <button
                key={g}
                onClick={() => updateConfig({ gender: g })}
                className={`flex-1 py-2 rounded-ios text-sm capitalize ${
                  localConfig.gender === g
                    ? 'bg-wabyz-primary text-white'
                    : 'bg-ios-bg text-ios-label border border-ios-separator'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Tono de piel */}
        <div>
          <label className="text-sm font-semibold block mb-2">Skin Tone</label>
          <div className="flex gap-3">
            {[
              { key: 'light', color: '#FFE0BD' },
              { key: 'medium', color: '#D4956A' },
              { key: 'dark', color: '#8D5524' },
            ].map(({ key, color }) => (
              <button
                key={key}
                onClick={() => updateConfig({ skinTone: key as AvatarConfig['skinTone'] })}
                style={{ backgroundColor: color }}
                className={`w-10 h-10 rounded-full border-4 ${
                  localConfig.skinTone === key ? 'border-wabyz-primary' : 'border-transparent'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Color de cabello */}
        <div>
          <label className="text-sm font-semibold block mb-2">Hair Color</label>
          <div className="flex gap-2 flex-wrap">
            {[
              { key: 'black', color: '#1A1A1A' },
              { key: 'brown', color: '#6B3A2A' },
              { key: 'blonde', color: '#D4A017' },
              { key: 'red', color: '#B22222' },
              { key: 'gray', color: '#808080' },
            ].map(({ key, color }) => (
              <button
                key={key}
                onClick={() => updateConfig({ hairColor: key })}
                style={{ backgroundColor: color }}
                className={`w-8 h-8 rounded-full border-4 ${
                  localConfig.hairColor === key ? 'border-wabyz-primary' : 'border-transparent'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Color de ojos */}
        <div>
          <label className="text-sm font-semibold block mb-2">Eye Color</label>
          <div className="flex gap-2">
            {(['brown', 'blue', 'green'] as const).map((e) => (
              <button
                key={e}
                onClick={() => updateConfig({ eyes: e })}
                className={`flex-1 py-2 rounded-ios text-sm capitalize ${
                  localConfig.eyes === e
                    ? 'bg-wabyz-primary text-white'
                    : 'bg-ios-bg text-ios-label border border-ios-separator'
                }`}
              >
                {e}
              </button>
            ))}
          </div>
        </div>

        {/* Botón guardar */}
        <button
          onClick={handleSave}
          className="w-full py-3 bg-wabyz-primary text-white rounded-ios font-semibold mt-4"
        >
          {saved ? 'Saved!' : 'Save Avatar'}
        </button>
      </div>
    </div>
  )
}

export default AvatarPage
