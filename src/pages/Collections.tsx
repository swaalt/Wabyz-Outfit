import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCollections } from '@/hooks/useCollections'
import { useOutfitStore } from '@/store/useOutfitStore'

const Collections = () => {
  const { collections, loadCollections, createManualCollection, deleteCollection, generateAutoCollections } =
    useCollections()
  const { outfits } = useOutfitStore()
  const navigate = useNavigate()
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newCollName, setNewCollName] = useState('')

  useEffect(() => {
    loadCollections()
  }, [])

  const handleCreate = async () => {
    if (!newCollName.trim()) return
    await createManualCollection(newCollName.trim())
    setNewCollName('')
    setShowCreateForm(false)
  }

  const handleGenerateAuto = async () => {
    await generateAutoCollections()
  }

  return (
    <div className="page-container">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Collections</h1>
        <div className="flex gap-2">
          <button
            onClick={handleGenerateAuto}
            className="text-sm px-3 py-1.5 rounded-ios border border-ios-separator text-ios-label bg-ios-bg"
          >
            Auto
          </button>
          <button
            onClick={() => setShowCreateForm(true)}
            className="text-sm px-3 py-1.5 rounded-ios bg-wabyz-primary text-white"
          >
            + New
          </button>
        </div>
      </div>

      {/* Create form */}
      {showCreateForm && (
        <div className="bg-white rounded-ios p-4 shadow-sm mb-4">
          <p className="font-semibold mb-2">New Collection</p>
          <input
            type="text"
            placeholder="Collection name..."
            value={newCollName}
            onChange={(e) => setNewCollName(e.target.value)}
            className="w-full border border-ios-separator rounded-ios px-3 py-2 text-sm mb-2 focus:outline-none focus:border-wabyz-primary"
            onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
          />
          <div className="flex gap-2">
            <button
              onClick={handleCreate}
              className="flex-1 py-2 bg-wabyz-primary text-white rounded-ios text-sm"
            >
              Create
            </button>
            <button
              onClick={() => setShowCreateForm(false)}
              className="flex-1 py-2 bg-ios-bg border border-ios-separator rounded-ios text-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Empty state */}
      {collections.length === 0 && (
        <div className="text-center py-16">
          <p className="text-4xl mb-4">📁</p>
          <p className="text-ios-secondary mb-4">No collections yet</p>
          <button
            onClick={handleGenerateAuto}
            className="px-4 py-2 bg-wabyz-primary text-white rounded-ios text-sm"
          >
            Generate from my outfits
          </button>
        </div>
      )}

      {/* Collections list */}
      <div className="space-y-3">
        {collections.map((coll) => {
          const collOutfits = outfits.filter((o) => coll.outfits.includes(o.id))
          return (
            <div key={coll.id} className="bg-white rounded-ios p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{coll.name}</h3>
                    {coll.type === 'auto' && (
                      <span className="text-xs bg-ios-bg border border-ios-separator rounded-full px-2 py-0.5 text-ios-secondary">
                        Auto
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-ios-secondary mt-0.5">{collOutfits.length} outfits</p>
                </div>
                <div className="flex gap-2 items-center">
                  {coll.type === 'manual' && (
                    <button
                      onClick={() => deleteCollection(coll.id)}
                      className="text-ios-red text-sm"
                    >
                      Delete
                    </button>
                  )}
                  <button
                    onClick={() => navigate(`/collections/${coll.id}`)}
                    className="text-ios-blue text-sm"
                  >
                    View →
                  </button>
                </div>
              </div>

              {/* Preview thumbnails */}
              {collOutfits.length > 0 && (
                <div className="flex gap-1 mt-3 overflow-x-auto">
                  {collOutfits.slice(0, 5).map((o) => (
                    <div
                      key={o.id}
                      className="flex-shrink-0 w-12 h-12 bg-ios-bg rounded-ios overflow-hidden flex items-center justify-center text-lg"
                    >
                      👕
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Collections
