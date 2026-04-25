import { useState } from 'react'
import { useAuthStore } from '@/store/useAuthStore'

const Login = () => {
  const [isLoading, setIsLoading] = useState(false)
  const { signInWithGoogle } = useAuthStore()

  const handleSignIn = async () => {
    setIsLoading(true)
    try {
      await signInWithGoogle()
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-ios-bg px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Wabyz Outfit</h1>
        <p className="text-ios-secondary text-lg">
          Manage your style with AI
        </p>
      </div>

      <button
        onClick={handleSignIn}
        disabled={isLoading}
        className="ios-btn-primary w-full max-w-xs py-3 rounded-ios font-semibold"
      >
        {isLoading ? 'Signing in...' : 'Sign in with Google'}
      </button>
    </div>
  )
}

export default Login
