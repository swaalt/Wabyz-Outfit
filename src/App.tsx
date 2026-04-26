import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from '@/store/useAuthStore'
import Login from '@/pages/Auth/Login'
import Home from '@/pages/Home'
import Closet from '@/pages/Closet'
import OutfitBuilder from '@/pages/OutfitBuilder'
import Outfits from '@/pages/Outfits'
import OutfitDetail from '@/pages/OutfitDetail'
import Compare from '@/pages/Compare'
import BottomNav from '@/components/BottomNav'
import SideNav from '@/components/SideNav'
import AvatarPage from '@/pages/Avatar'
import Collections from '@/pages/Collections'
import CollectionDetail from '@/pages/CollectionDetail'

function App() {
  const { user, isLoading, initAuth } = useAuthStore()

  useEffect(() => {
    initAuth()
  }, [initAuth])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p>Loading...</p>
      </div>
    )
  }

  if (!user) {
    return <Login />
  }

  const appRoutes = (
    <>
      <Route path="/" element={<Home />} />
      <Route path="/closet" element={<Closet />} />
      <Route path="/outfits/new" element={<OutfitBuilder />} />
      <Route path="/outfits" element={<Outfits />} />
      <Route path="/outfits/:id" element={<OutfitDetail />} />
      <Route path="/collections" element={<Collections />} />
      <Route path="/collections/:id" element={<CollectionDetail />} />
      <Route path="/avatar" element={<AvatarPage />} />
      <Route path="/compare" element={<Compare />} />
      <Route path="*" element={<Navigate to="/" />} />
    </>
  )

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-ios-bg">
        {/* Desktop layout: sidebar + main */}
        <div className="hidden lg:flex">
          <SideNav />
          <main className="flex-1 ml-60 pb-8">
            <Routes>{appRoutes}</Routes>
          </main>
        </div>
        {/* Mobile / tablet layout: content + bottom nav */}
        <div className="lg:hidden pb-20">
          <Routes>{appRoutes}</Routes>
          <BottomNav />
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App
