import { useNavigate } from 'react-router-dom'
import { useOutfitStore } from '@/store/useOutfitStore'
import { useUIStore } from '@/store/useUIStore'
import { AvatarRenderer } from '@/components/AvatarRenderer'
import type { Outfit, Garment, AvatarConfig } from '@/models/types'

const getScoreColor = (score: number) =>
  score >= 80 ? '#34c759' : score >= 60 ? '#F59E0B' : '#ff3b30'

const CompareColumn = ({
  outfit,
  garments,
  avatarConfig,
}: {
  outfit: Outfit
  garments: Garment[]
  avatarConfig: AvatarConfig | null
}) => (
  <div className="flex-1 min-w-0">
    {/* Avatar */}
    <div className="bg-ios-bg rounded-ios flex justify-center py-3 mb-3">
      {avatarConfig ? (
        <AvatarRenderer config={avatarConfig} garments={garments} size={110} />
      ) : (
        <div className="text-4xl py-6">👕</div>
      )}
    </div>

    {/* Name + context */}
    <p className="font-semibold text-sm truncate mb-0.5">{outfit.name}</p>
    <span className="text-xs text-ios-secondary capitalize">{outfit.context ?? 'casual'}</span>

    {/* Overall score */}
    <div className="flex items-center gap-1 mt-2 mb-3">
      <span className="text-2xl font-bold" style={{ color: getScoreColor(outfit.score.overall) }}>
        {outfit.score.overall}
      </span>
      <span className="text-xs text-ios-secondary">/ 100</span>
    </div>

    {/* Score breakdown bars */}
    {(['color', 'style', 'trends', 'context'] as const).map(key => (
      <div key={key} className="mb-2">
        <div className="flex justify-between text-xs mb-0.5">
          <span className="text-ios-secondary capitalize">{key}</span>
          <span className="font-semibold" style={{ color: getScoreColor(outfit.score[key]) }}>
            {outfit.score[key]}
          </span>
        </div>
        <div className="h-1.5 bg-ios-separator rounded-full">
          <div
            className="h-1.5 rounded-full"
            style={{
              width: `${outfit.score[key]}%`,
              backgroundColor: getScoreColor(outfit.score[key]),
            }}
          />
        </div>
      </div>
    ))}

    {/* Garments */}
    <div className="mt-3">
      <p className="text-xs text-ios-secondary mb-1">PIECES</p>
      <div className="flex flex-wrap gap-1">
        {garments.map(g => (
          <span
            key={g.id}
            className="text-xs bg-ios-bg border border-ios-separator rounded-full px-2 py-0.5 capitalize"
          >
            {g.type}
          </span>
        ))}
      </div>
    </div>
  </div>
)

const Compare = () => {
  const navigate = useNavigate()
  const { outfits, closet, avatarConfig } = useOutfitStore()
  const { comparisonOutfitIds, clearComparison } = useUIStore()

  const compareOutfits = outfits.filter(o => comparisonOutfitIds.includes(o.id))

  if (compareOutfits.length < 2) {
    return (
      <div className="page-container text-center py-16">
        <p className="text-4xl mb-4">⚖️</p>
        <p className="text-ios-secondary mb-4">Select 2-3 outfits from the gallery to compare</p>
        <button onClick={() => navigate('/outfits')} className="px-4 py-2 bg-wabyz-primary text-white rounded-ios text-sm">
          Go to Gallery
        </button>
      </div>
    )
  }

  // Winner: highest overall score
  const winner = compareOutfits.reduce((best, o) => o.score.overall > best.score.overall ? o : best)

  const handleClear = () => {
    clearComparison()
    navigate('/outfits')
  }

  return (
    <div className="page-container">
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => navigate('/outfits')} className="text-ios-blue font-medium">← Back</button>
        <h1 className="text-xl font-bold">Compare</h1>
        <button onClick={handleClear} className="text-ios-red text-sm">Clear</button>
      </div>

      {/* Winner banner */}
      <div className="bg-wabyz-primary text-white rounded-ios p-3 mb-4 text-center">
        <p className="text-xs opacity-80">Best Outfit</p>
        <p className="font-bold">🏆 {winner.name} ({winner.score.overall}/100)</p>
      </div>

      {/* Side by side columns */}
      <div className="flex gap-3 overflow-x-auto pb-4">
        {compareOutfits.map(outfit => {
          const garments = closet.filter(g => outfit.garments.includes(g.id))
          return (
            <CompareColumn
              key={outfit.id}
              outfit={outfit}
              garments={garments}
              avatarConfig={avatarConfig}
            />
          )
        })}
      </div>

      {/* Feedback comparison */}
      <div className="mt-4 space-y-3">
        <h2 className="text-sm font-semibold text-ios-secondary">AI FEEDBACK</h2>
        {compareOutfits.map(o => (
          <div key={o.id} className="bg-white rounded-ios p-3 shadow-sm">
            <p className="text-xs font-semibold mb-1 text-wabyz-primary">{o.name}</p>
            <p className="text-sm text-ios-label">{o.feedback || 'No feedback available.'}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Compare
