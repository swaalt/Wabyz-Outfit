import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useOutfitStore } from '@/store/useOutfitStore'
import { useUIStore } from '@/store/useUIStore'
import { useCloset } from '@/hooks/useCloset'
import { useOutfits } from '@/hooks/useOutfits'
import { AvatarRenderer } from '@/components/AvatarRenderer'
import type { Garment } from '@/models/types'

const CONTEXTS = ['casual', 'formal', 'sporty', 'travel', 'date', 'work', 'beach', 'party']

const OutfitBuilder = () => {
  const navigate = useNavigate()
  const { garments, loadCloset } = useCloset()
  const { createOutfit } = useOutfits()
  const { avatarConfig } = useOutfitStore()
  const { showToast } = useUIStore()

  const [selectedGarmentIds, setSelectedGarmentIds] = useState<string[]>([])
  const [outfitName, setOutfitName] = useState('')
  const [outfitContext, setOutfitContext] = useState('casual')
  const [isEvaluating, setIsEvaluating] = useState(false)

  useEffect(() => {
    loadCloset()
  }, [])

  const selectedGarments: Garment[] = garments.filter((g) =>
    selectedGarmentIds.includes(g.id),
  )

  const toggleGarment = (garmentId: string) => {
    setSelectedGarmentIds((prev) =>
      prev.includes(garmentId)
        ? prev.filter((id) => id !== garmentId)
        : [...prev, garmentId],
    )
  }

  const handleSave = async () => {
    if (selectedGarmentIds.length === 0) {
      showToast('Add at least one garment', 'error')
      return
    }
    const name = outfitName || `Outfit ${new Date().toLocaleDateString()}`
    setIsEvaluating(true)
    try {
      await createOutfit(name, selectedGarmentIds, outfitContext)
      showToast('Outfit saved!', 'success')
      navigate('/outfits')
    } catch {
      showToast('Failed to evaluate outfit', 'error')
    } finally {
      setIsEvaluating(false)
    }
  }

  return (
    <div className="page-container">
      <h1 className="text-2xl font-bold mb-4">Create Outfit</h1>

      {/* Top: Avatar + Info */}
      <div className="flex gap-4 mb-6">
        {/* Avatar preview */}
        <div className="flex-shrink-0 flex justify-center">
          {avatarConfig ? (
            <AvatarRenderer config={avatarConfig} garments={selectedGarments} size={140} />
          ) : (
            <div className="w-28 h-44 bg-gray-100 rounded-ios flex items-center justify-center text-gray-400 text-sm">
              No avatar
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 space-y-3">
          <div>
            <label className="text-xs font-semibold text-ios-secondary block mb-1">
              OUTFIT NAME
            </label>
            <input
              type="text"
              placeholder="e.g. Casual Friday"
              value={outfitName}
              onChange={(e) => setOutfitName(e.target.value)}
              className="w-full border border-ios-separator rounded-ios px-3 py-2 text-sm focus:outline-none focus:border-wabyz-primary bg-white"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-ios-secondary block mb-1">
              CONTEXT
            </label>
            <div className="flex flex-wrap gap-1">
              {CONTEXTS.map((ctx) => (
                <button
                  key={ctx}
                  onClick={() => setOutfitContext(ctx)}
                  className={`px-2 py-1 rounded-full text-xs capitalize ${
                    outfitContext === ctx
                      ? 'bg-wabyz-primary text-white'
                      : 'bg-ios-bg text-ios-label border border-ios-separator'
                  }`}
                >
                  {ctx}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Selected garments chips */}
      {selectedGarments.length > 0 && (
        <div className="mb-4">
          <p className="text-xs font-semibold text-ios-secondary mb-2">
            SELECTED ({selectedGarments.length})
          </p>
          <div className="flex flex-wrap gap-2">
            {selectedGarments.map((g) => (
              <div
                key={g.id}
                className="flex items-center gap-1 bg-ios-bg border border-ios-separator rounded-full px-3 py-1"
              >
                <span className="text-xs capitalize">{g.type}</span>
                <button
                  onClick={() => toggleGarment(g.id)}
                  className="text-ios-red text-xs ml-1"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Closet grid */}
      <div className="mb-6">
        <p className="text-xs font-semibold text-ios-secondary mb-2">YOUR CLOSET</p>
        {garments.length === 0 ? (
          <p className="text-ios-secondary text-sm text-center py-8">
            No clothes yet. Add some from the Closet tab.
          </p>
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {garments.map((garment) => (
              <button
                key={garment.id}
                onClick={() => toggleGarment(garment.id)}
                className={`relative rounded-ios overflow-hidden border-2 transition-all ${
                  selectedGarmentIds.includes(garment.id)
                    ? 'border-wabyz-primary'
                    : 'border-transparent'
                }`}
              >
                <img
                  src={garment.imageUrl}
                  alt={garment.type}
                  className="w-full h-24 object-cover"
                />
                {selectedGarmentIds.includes(garment.id) && (
                  <div className="absolute top-1 right-1 bg-wabyz-primary text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">
                    ✓
                  </div>
                )}
                <p className="text-xs text-center py-1 capitalize">{garment.type}</p>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Save button */}
      <button
        onClick={handleSave}
        disabled={isEvaluating || selectedGarmentIds.length === 0}
        className="w-full py-3 bg-wabyz-primary text-white rounded-ios font-semibold disabled:opacity-50"
      >
        {isEvaluating ? 'Evaluating outfit...' : 'Evaluate & Save Outfit'}
      </button>
    </div>
  )
}

export default OutfitBuilder
