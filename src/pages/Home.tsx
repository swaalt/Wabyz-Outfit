import { useAuthStore } from '@/store/useAuthStore'

const Home = () => {
  const { user } = useAuthStore()

  return (
    <div className="page-container">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Welcome to Wabyz Outfit</h1>
        <p className="text-ios-secondary">{user?.email}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="ios-card p-6 rounded-ios">
          <div className="text-3xl mb-2">👕</div>
          <div className="text-sm text-ios-secondary">Closet Items</div>
          <div className="text-2xl font-bold mt-2">0</div>
        </div>
        <div className="ios-card p-6 rounded-ios">
          <div className="text-3xl mb-2">🎨</div>
          <div className="text-sm text-ios-secondary">Outfits</div>
          <div className="text-2xl font-bold mt-2">0</div>
        </div>
      </div>

      <p className="text-center text-ios-secondary py-8">
        Start by uploading clothes to your closet →
      </p>
    </div>
  )
}

export default Home
