import './aws-config.js'
import { useState } from 'react'
import { useEffect } from 'react'
import { Mail, Lock, ArrowRight } from 'lucide-react'
import { signIn, signUp, confirmSignUp, getCurrentUser,signOut } 
from 'aws-amplify/auth'


export default function AuthPage({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')

  const [showConfirm, setShowConfirm] = useState(false)
  const [code, setCode] = useState('')



  useEffect(() => {
  const checkUser = async () => {
    try {
      const user = await getCurrentUser()
      onLogin(user)   // Redirect to dashboard
    } catch (err) {
      // No user signed in → do nothing
    }
  }

  checkUser()
}, [])

  const handleConfirm = async () => {
  try {
    await confirmSignUp({
      username: email,
      confirmationCode: code,
    })

    alert("Email verified successfully! You can now login.")
    setShowConfirm(false)
  } catch (err) {
    setError(err.message)
  }
}

  const handleSubmit = async (e) => {
  e.preventDefault()
  setError('')

  if (!email || !password) {
    setError('Please fill in all fields')
    return
  }

  if (!isLogin && password !== confirmPassword) {
    setError('Passwords do not match')
    return
  }

  try {
    if (isLogin) {
      // LOGIN
      const { isSignedIn, nextStep } = await signIn({
        username: email,
        password,
      })

      if (isSignedIn) {
        const user = await getCurrentUser()
        onLogin(user)
      }
    } else {
      // SIGN UP
      await signUp({
        username: email,
        password,
        options: {
          userAttributes: {
            email,
          },
        },
      })

      alert("Check your email for verification code")
    }
  } 
catch (err) {
  if (err.name === "UserNotConfirmedException") {
    setShowConfirm(true)
    return
  }

  if (err.name === "AlreadySignedInException") {
    const user = await getCurrentUser()
    onLogin(user)
    return
  }

  setError(err.message)
}
}


  return (
    <div className="min-h-screen flex">
      {/* Left Side - Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center px-6 py-12 bg-white dark:bg-slate-950">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="mb-8 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-600 dark:bg-blue-500 rounded-lg mb-4">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">TaskFlow</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-2">Manage your tasks effortlessly</p>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-8 bg-gray-100 dark:bg-slate-900 p-1 rounded-lg">
            <button
              onClick={() => {
                setIsLogin(true)
                setError('')
              }}
              className={`flex-1 py-2 px-4 rounded font-medium transition-colors ${
                isLogin
                  ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => {
                setIsLogin(false)
                setError('')
              }}
              className={`flex-1 py-2 px-4 rounded font-medium transition-colors ${
                !isLogin
                  ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition"
                />
              </div>
            </div>

            {/* Confirm Password (Sign Up only) */}
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition"
                  />
                </div>
              </div>
            )}

            {showConfirm && (
  <div>
    <label>Verification Code</label>
    <input
      type="text"
      value={code}
      onChange={(e) => setCode(e.target.value)}
      placeholder="Enter code from email"
    />
    <button type="button" onClick={handleConfirm}>
      Confirm Account
    </button>
  </div>
)}

            {/* Error Message */}
            {error && (
              <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900 rounded-lg text-sm text-red-600 dark:text-red-400">
                {error}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 text-white font-semibold py-2.5 rounded-lg transition flex items-center justify-center gap-2 mt-6"
            >
              {isLogin ? 'Login' : 'Create Account'} <ArrowRight className="w-4 h-4" />
            </button>

            {/* Footer */}
            <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-4">
              {isLogin ? "Don't have an account? " : 'Already have an account? '}
              <button
                type="button"
                onClick={() => {
                  setIsLogin(!isLogin)
                  setError('')
                }}
                className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
              >
                {isLogin ? 'Sign Up' : 'Login'}
              </button>
            </p>
          </form>
        </div>
      </div>

      {/* Right Side - Welcome */}
      <div className="hidden md:flex w-1/2 bg-linear-to-br from-blue-600 to-blue-800 dark:from-blue-900 dark:to-slate-950 items-center justify-center p-12">
        <div className="text-center text-white">
          <div className="mb-8">
            <svg className="w-24 h-24 mx-auto mb-6 opacity-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
          </div>
          <h2 className="text-4xl font-bold mb-4">Welcome to TaskFlow</h2>
          <p className="text-lg text-blue-100 mb-8 max-w-md">
            Organize your work, boost productivity, and achieve your goals with our modern task management platform.
          </p>
          <div className="space-y-4 text-left max-w-md mx-auto">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center text-sm font-bold">✓</div>
              <span>Easy task creation and management</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center text-sm font-bold">✓</div>
              <span>Real-time task tracking</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center text-sm font-bold">✓</div>
              <span>Priority-based organization</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
