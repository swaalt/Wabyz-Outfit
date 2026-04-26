import { useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useOutfitStore } from '@/store/useOutfitStore'
import { useCollections } from '@/hooks/useCollections'
import { useOutfits } from '@/hooks/useOutfits'

const CollectionDetail = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { collections, loadCollections } = useCollections()
  const { outfits } = useOutfitStore()
  const { loadOutfits } = useOutfits()

  useEffect(() => {
    loadCollections()
    loadOutfits()
  }, [])

  const collection = collections.find((c) => c.id === id)
  const collOutfits = collection ? outfits.filter((o) => collection.outfits.includes(o.id)) : []

  if (!collection) {
    return (
      <div className="page-container">
        <p className="text-ios-secondary">Collection not found.</p>
      </div>
    )
  }

  return (
    <div className="page-container">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate('/collections')} className="text-ios-blue font-medium">
          ← Back
        </button>
        <h1 className="text-2xl font-bold">{collection.name}</h1>
        {collection.type === 'auto' && (
          <span className="text-xs bg-ios-bg border border-ios-separator rounded-full px-2 py-0.5 text-ios-secondary">
            Auto
          </span>
        )}
      </div>

      {collOutfits.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-ios-secondary">No outfits in this collection yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {collOutfits.map((outfit) => (
            <Link key={outfit.id} to={`/outfits/${outfit.id}`}>
              <div className="bg-white rounded-ios p-3 shadow-sm">
                <div className="w-full h-24 bg-ios-bg rounded-ios mb-2 flex items-center justify-center text-2xl">
                  👕
                </div>
                <p className="font-medium text-sm truncate">{outfit.name}</p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-ios-secondary">{outfit.context ?? 'casual'}</span>
                  <span
                    className="text-xs font-bold"
                    style={{
                      color:
                        outfit.score.overall >= 80
                          ? '#34c759'
                          : outfit.score.overall >= 60
                            ? '#F59E0B'
                            : '#ff3b30',
                    }}
                  >
                    {outfit.score.overall}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default CollectionDetail
