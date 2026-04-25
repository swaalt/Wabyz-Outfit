import type { Garment } from '@/models/types'

interface GarmentCardProps {
  garment: Garment
  onDelete?: (id: string) => void
}

const GarmentCard = ({ garment, onDelete }: GarmentCardProps) => {
  return (
    <div className="ios-card rounded-ios overflow-hidden relative">
      <img
        src={garment.imageUrl}
        alt={garment.type}
        className="w-full h-40 object-cover"
      />
      <div className="p-3">
        <p className="font-medium text-sm capitalize">{garment.type}</p>
        <p className="text-ios-secondary text-xs capitalize">
          {garment.color} · {garment.category}
        </p>
      </div>
      {onDelete && (
        <button
          onClick={() => onDelete(garment.id)}
          className="absolute top-2 right-2 bg-ios-red text-white rounded-full w-6 h-6 text-xs flex items-center justify-center"
        >
          ×
        </button>
      )}
    </div>
  )
}

export default GarmentCard
