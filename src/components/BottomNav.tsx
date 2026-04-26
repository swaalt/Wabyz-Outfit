import { Link, useLocation } from 'react-router-dom'

const BottomNav = () => {
  const location = useLocation()

  const navItems = [
    { path: '/', label: 'Home', icon: '🏠' },
    { path: '/closet', label: 'Closet', icon: '👕' },
    { path: '/outfits/new', label: 'Create', icon: '✨' },
    { path: '/outfits', label: 'Outfits', icon: '🎨' },
    { path: '/avatar', label: 'Avatar', icon: '👤' },
    { path: '/collections', label: 'Collections', icon: '📁' },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 lg:hidden bg-ios-card border-t border-ios-separator flex justify-around">
      {navItems.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          className={`flex-1 py-3 text-center text-sm font-medium transition-colors ${
            location.pathname === item.path
              ? 'text-wabyz-primary'
              : 'text-ios-secondary'
          }`}
        >
          <div className="text-xl mb-1">{item.icon}</div>
          {item.label}
        </Link>
      ))}
    </nav>
  )
}

export default BottomNav
