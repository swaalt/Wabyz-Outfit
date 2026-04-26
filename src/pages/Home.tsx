import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/useAuthStore'
import { useOutfitStore } from '@/store/useOutfitStore'
import { useCloset } from '@/hooks/useCloset'
import { useOutfits } from '@/hooks/useOutfits'
import { useAvatar } from '@/hooks/useAvatar'
import { AvatarRenderer } from '@/components/AvatarRenderer'

const Home = () => {
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const { outfits, closet, avatarConfig } = useOutfitStore()
  const { loadCloset } = useCloset()
  const { loadOutfits } = useOutfits()
  const { loadAvatarConfig } = useAvatar()

  useEffect(() => {
    loadCloset()
    loadOutfits()
    loadAvatarConfig()
  }, [])

  // Stats
  const totalGarments = closet.length
  const totalOutfits = outfits.length
  const avgScore =
    outfits.length > 0
      ? Math.round(outfits.reduce((sum, o) => sum + o.score.overall, 0) / outfits.length)
      : 0
  const favorites = outfits.filter((o) => o.isFavorite).length

  // Best outfit
  const bestOutfit =
    outfits.length > 0
      ? outfits.reduce((best, o) => (o.score.overall > best.score.overall ? o : best))
      : null

  // Recent outfits (last 3)
  const recentOutfits = [...outfits]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 3)

  const firstName =
    user?.displayName?.split(' ')[0] ?? user?.email?.split('@')[0] ?? 'there'

  return (
    <div className="page-container pb-8">

      {/* Greeting */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Hi, {firstName} 👋</h1>
          <p className="text-ios-secondary text-sm">Your style dashboard</p>
        </div>
        {/* Avatar mini preview */}
        {avatarConfig && (
          <div className="cursor-pointer" onClick={() => navigate('/avatar')}>
            <AvatarRenderer config={avatarConfig} size={60} />
          </div>
        )}
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Garments', value: totalGarments, emoji: '👕', path: '/closet' },
          { label: 'Outfits', value: totalOutfits, emoji: '🎨', path: '/outfits' },
          { label: 'Avg Score', value: avgScore, emoji: '⭐', path: '/outfits' },
          { label: 'Favorites', value: favorites, emoji: '❤️', path: '/outfits' },
        ].map((stat) => (
          <Link key={stat.label} to={stat.path}>
            <div className="bg-white rounded-ios p-4 shadow-sm text-center active:scale-95 transition-transform">
              <div className="text-2xl mb-1">{stat.emoji}</div>
              <div className="text-xl font-bold">{stat.value}</div>
              <div className="text-xs text-ios-secondary">{stat.label}</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <button
          onClick={() => navigate('/closet')}
          className="flex items-center gap-3 bg-wabyz-primary text-white rounded-ios p-4"
        >
          <span className="text-2xl">👕</span>
          <div className="text-left">
            <p className="font-semibold text-sm">Add Garment</p>
            <p className="text-xs opacity-80">Upload to closet</p>
          </div>
        </button>
        <button
          onClick={() => navigate('/outfits/new')}
          className="flex items-center gap-3 bg-white border-2 border-wabyz-primary text-wabyz-primary rounded-ios p-4"
        >
          <span className="text-2xl">✨</span>
          <div className="text-left">
            <p className="font-semibold text-sm">Create Outfit</p>
            <p className="text-xs opacity-80">Build a new look</p>
          </div>
        </button>
      </div>

      {/* Best outfit */}
      {bestOutfit && (
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-semibold text-sm text-ios-secondary">🏆 BEST OUTFIT</h2>
            <Link to={`/outfits/${bestOutfit.id}`} className="text-ios-blue text-xs">
              See more →
            </Link>
          </div>
          <Link to={`/outfits/${bestOutfit.id}`}>
            <div className="bg-white rounded-ios p-4 shadow-sm flex items-center gap-4">
              {avatarConfig && (
                <AvatarRenderer
                  config={avatarConfig}
                  garments={closet.filter((g) => bestOutfit.garments.includes(g.id))}
                  size={80}
                />
              )}
              <div className="flex-1">
                <p className="font-semibold">{bestOutfit.name}</p>
                <p className="text-xs text-ios-secondary capitalize mb-2">
                  {bestOutfit.context ?? 'casual'}
                </p>
                <div className="flex items-center gap-2">
                  <div className="h-2 bg-ios-separator rounded-full flex-1">
                    <div
                      className="h-2 rounded-full bg-ios-green"
                      style={{ width: `${bestOutfit.score.overall}%` }}
                    />
                  </div>
                  <span className="text-sm font-bold text-ios-green">
                    {bestOutfit.score.overall}
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </div>
      )}

      {/* Recent outfits */}
      {recentOutfits.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-semibold text-sm text-ios-secondary">🕐 RECENT</h2>
            <Link to="/outfits" className="text-ios-blue text-xs">
              See all →
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {recentOutfits.map((outfit) => (
              <Link key={outfit.id} to={`/outfits/${outfit.id}`}>
                <div className="bg-white rounded-ios overflow-hidden shadow-sm">
                  <div className="bg-ios-bg h-20 flex items-end justify-center">
                    {avatarConfig && (
                      <AvatarRenderer
                        config={avatarConfig}
                        garments={closet.filter((g) => outfit.garments.includes(g.id))}
                        size={60}
                      />
                    )}
                  </div>
                  <div className="p-2">
                    <p className="text-xs font-medium truncate">{outfit.name}</p>
                    <p className="text-xs text-ios-secondary">{outfit.score.overall}/100</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Empty state */}
      {totalGarments === 0 && totalOutfits === 0 && (
        <div className="text-center py-12">
          <p className="text-5xl mb-4">👗</p>
          <p className="font-semibold text-lg mb-2">Start building your wardrobe</p>
          <p className="text-ios-secondary text-sm mb-6">
            Upload photos of your clothes to get started
          </p>
          <button
            onClick={() => navigate('/closet')}
            className="px-6 py-3 bg-wabyz-primary text-white rounded-ios font-semibold"
          >
            Upload First Garment
          </button>
        </div>
      )}
    </div>
  )
}

export default Home
