import { AvatarRenderer } from '@/components/AvatarRenderer'
import type { AvatarConfig, Garment, Outfit } from '@/models/types'

interface OutfitCardProps {
  outfit: Outfit
  garments: Garment[]
  avatarConfig: AvatarConfig | null
  onFavorite: (id: string) => void
  onDelete: (id: string) => void
  onSelect: (id: string) => void
  isComparing?: boolean
  onToggleCompare?: (id: string) => void
}

const OutfitCard = ({
  outfit,
  garments,
  avatarConfig,
  onFavorite,
  onDelete,
  onSelect,
  isComparing,
  onToggleCompare,
}: OutfitCardProps) => {
  const scoreColor =
    outfit.score.overall >= 80
      ? '#34c759'
      : outfit.score.overall >= 60
        ? '#F59E0B'
        : '#ff3b30'

  return (
    <div
      className={`bg-white rounded-ios shadow-sm overflow-hidden cursor-pointer transition-transform active:scale-95 ${isComparing ? 'ring-2 ring-wabyz-primary' : ''}`}
      onClick={() => onSelect(outfit.id)}
    >
      {/* Avatar preview */}
      <div className="bg-ios-bg flex items-end justify-center h-36 pt-2">
        {avatarConfig ? (
          <AvatarRenderer config={avatarConfig} garments={garments} size={100} />
        ) : (
          <div className="text-4xl pb-2">👕</div>
        )}
      </div>

      {/* Info */}
      <div className="p-3">
        <div className="flex items-start justify-between gap-1">
          <p className="font-semibold text-sm truncate flex-1">{outfit.name}</p>
          <span className="font-bold text-sm flex-shrink-0" style={{ color: scoreColor }}>
            {outfit.score.overall}
          </span>
        </div>
        <p className="text-xs text-ios-secondary capitalize mt-0.5">{outfit.context ?? 'casual'}</p>

        {/* Actions row */}
        <div className="flex items-center justify-between mt-2">
          <button
            onClick={e => {
              e.stopPropagation()
              onFavorite(outfit.id)
            }}
            className="text-lg"
          >
            {outfit.isFavorite ? '❤️' : '🤍'}
          </button>

          {onToggleCompare && (
            <button
              onClick={e => {
                e.stopPropagation()
                onToggleCompare(outfit.id)
              }}
              className={`text-xs px-2 py-1 rounded-full border ${isComparing ? 'bg-wabyz-primary text-white border-wabyz-primary' : 'border-ios-separator text-ios-secondary'}`}
            >
              Compare
            </button>
          )}

          <button
            onClick={e => {
              e.stopPropagation()
              onDelete(outfit.id)
            }}
            className="text-ios-red text-xs"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}

export default OutfitCard
