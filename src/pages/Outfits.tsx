import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useOutfitStore } from '@/store/useOutfitStore'
import { useUIStore } from '@/store/useUIStore'
import { useOutfits } from '@/hooks/useOutfits'
import { useAvatar } from '@/hooks/useAvatar'
import OutfitCard from '@/components/OutfitCard'

type SortOption = 'score' | 'date' | 'favorite' | 'used'
type FilterContext = 'all' | string

const Outfits = () => {
  const navigate = useNavigate()
  const { outfits, closet, avatarConfig } = useOutfitStore()
  const { comparisonOutfitIds, toggleComparisonOutfit } = useUIStore()
  const { loadOutfits, toggleFavorite, deleteOutfit } = useOutfits()
  const { loadAvatarConfig } = useAvatar()

  const [sortBy, setSortBy] = useState<SortOption>('score')
  const [filterContext, setFilterContext] = useState<FilterContext>('all')

  useEffect(() => {
    loadOutfits()
    loadAvatarConfig()
  }, [])

  // Unique contexts derived from outfits
  const contexts = ['all', ...new Set(outfits.map(o => o.context).filter(Boolean) as string[])]

  // Filter
  let filtered = outfits
  if (filterContext !== 'all') filtered = filtered.filter(o => o.context === filterContext)

  // Sort
  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'score') return b.score.overall - a.score.overall
    if (sortBy === 'date') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    if (sortBy === 'favorite') return (b.isFavorite ? 1 : 0) - (a.isFavorite ? 1 : 0)
    if (sortBy === 'used') return b.usedCount - a.usedCount
    return 0
  })

  return (
    <div className="page-container">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Outfits</h1>
        <button
          onClick={() => navigate('/outfits/new')}
          className="px-3 py-1.5 bg-wabyz-primary text-white rounded-ios text-sm"
        >
          + Create
        </button>
      </div>

      {/* Compare bar (visible when 2+ outfits are selected) */}
      {comparisonOutfitIds.length >= 2 && (
        <div className="bg-wabyz-primary text-white rounded-ios p-3 mb-4 flex items-center justify-between">
          <span className="text-sm">{comparisonOutfitIds.length} outfits selected</span>
          <button
            onClick={() => navigate('/compare')}
            className="text-sm font-semibold underline"
          >
            Compare →
          </button>
        </div>
      )}

      {/* Sort & Filter */}
      <div className="mb-4 space-y-2">
        {/* Sort options */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {(['score', 'date', 'favorite', 'used'] as SortOption[]).map(opt => (
            <button
              key={opt}
              onClick={() => setSortBy(opt)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs capitalize ${sortBy === opt ? 'bg-wabyz-primary text-white' : 'bg-ios-bg border border-ios-separator text-ios-label'}`}
            >
              {opt === 'score'
                ? '⭐ Top Rated'
                : opt === 'date'
                  ? '🕐 Recent'
                  : opt === 'favorite'
                    ? '❤️ Favorites'
                    : '🔥 Most Used'}
            </button>
          ))}
        </div>

        {/* Context filter (only shown when there are multiple contexts) */}
        {contexts.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-1">
            {contexts.map(ctx => (
              <button
                key={ctx}
                onClick={() => setFilterContext(ctx)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs capitalize ${filterContext === ctx ? 'bg-wabyz-primary text-white' : 'bg-ios-bg border border-ios-separator text-ios-label'}`}
              >
                {ctx}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Empty state */}
      {sorted.length === 0 && (
        <div className="text-center py-16">
          <p className="text-4xl mb-4">🎨</p>
          <p className="text-ios-secondary mb-4">No outfits yet</p>
          <button
            onClick={() => navigate('/outfits/new')}
            className="px-4 py-2 bg-wabyz-primary text-white rounded-ios text-sm"
          >
            Create your first outfit
          </button>
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {sorted.map(outfit => {
          const garments = closet.filter(g => outfit.garments.includes(g.id))
          return (
            <OutfitCard
              key={outfit.id}
              outfit={outfit}
              garments={garments}
              avatarConfig={avatarConfig}
              onFavorite={toggleFavorite}
              onDelete={deleteOutfit}
              onSelect={id => navigate(`/outfits/${id}`)}
              isComparing={comparisonOutfitIds.includes(outfit.id)}
              onToggleCompare={toggleComparisonOutfit}
            />
          )
        })}
      </div>
    </div>
  )
}

export default Outfits
