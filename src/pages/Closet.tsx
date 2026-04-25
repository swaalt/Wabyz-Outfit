import { useEffect } from 'react'
import { useCloset } from '@/hooks/useCloset'
import { useUIStore } from '@/store/useUIStore'
import GarmentCard from '@/components/GarmentCard'
import GeminiUploadWizard from '@/components/GeminiUploadWizard'

const Closet = () => {
  const { garments, isLoading, loadCloset, deleteGarment } = useCloset()
  const openUploadModal = useUIStore((state) => state.openUploadModal)
  const isUploadModalOpen = useUIStore((state) => state.isUploadModalOpen)
  const closeUploadModal = useUIStore((state) => state.closeUploadModal)

  useEffect(() => {
    loadCloset()
  }, [])

  return (
    <div className="page-container">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">My Closet</h1>
        <button
          onClick={openUploadModal}
          className="bg-wabyz-primary text-white px-4 py-2 rounded-ios font-semibold"
        >
          + Add
        </button>
      </div>

      {/* Loading state */}
      {isLoading && (
        <p className="text-ios-secondary text-center py-8">Loading your closet...</p>
      )}

      {/* Empty state */}
      {!isLoading && garments.length === 0 && (
        <div className="text-center py-16">
          <p className="text-4xl mb-4">👕</p>
          <p className="text-ios-secondary">Your closet is empty</p>
          <button
            onClick={openUploadModal}
            className="bg-wabyz-primary text-white px-6 py-3 rounded-ios font-semibold mt-4"
          >
            Add your first garment
          </button>
        </div>
      )}

      {/* Grid de prendas */}
      {garments.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {garments.map((garment) => (
            <GarmentCard
              key={garment.id}
              garment={garment}
              onDelete={deleteGarment}
            />
          ))}
        </div>
      )}

      {/* Upload Modal */}
      {isUploadModalOpen && (
        <GeminiUploadWizard onClose={closeUploadModal} />
      )}
    </div>
  )
}

export default Closet
