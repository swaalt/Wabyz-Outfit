import { Link, useLocation } from 'react-router-dom'
import { useAuthStore } from '@/store/useAuthStore'

const navItems = [
  { path: '/', label: 'Home', icon: '🏠' },
  { path: '/closet', label: 'Closet', icon: '👕' },
  { path: '/outfits/new', label: 'Create', icon: '✨' },
  { path: '/outfits', label: 'Outfits', icon: '🎨' },
  { path: '/collections', label: 'Collections', icon: '📁' },
  { path: '/avatar', label: 'Avatar', icon: '👤' },
]

const SideNav = () => {
  const location = useLocation()
  const { signOut } = useAuthStore()

  return (
    <nav className="fixed left-0 top-0 h-screen w-60 bg-white border-r border-ios-separator flex flex-col py-6 z-50">
      {/* Logo */}
      <div className="px-6 mb-8">
        <h1 className="text-xl font-bold text-wabyz-primary">Wabyz Outfit</h1>
        <p className="text-xs text-ios-secondary">AI Style Manager</p>
      </div>

      {/* Nav items */}
      <div className="flex-1 space-y-1 px-3">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-ios text-sm font-medium transition-colors ${
              location.pathname === item.path
                ? 'bg-wabyz-primary text-white'
                : 'text-ios-label hover:bg-ios-bg'
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </div>

      {/* Sign out */}
      <div className="px-6">
        <button
          onClick={() => signOut()}
          className="w-full text-left text-sm text-ios-secondary hover:text-ios-red transition-colors py-2"
        >
          Sign out
        </button>
      </div>
    </nav>
  )
}

export default SideNav
