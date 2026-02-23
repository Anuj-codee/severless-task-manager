import './components/aws-config'
import { useState } from 'react'
import { signOut } from 'aws-amplify/auth'

import AuthPage from './components/AuthPage'
import Dashboard from './components/Dashboard'
import Navbar from './components/Navbar'

export default function App() {
  const [user, setUser] = useState(null)

  const handleLogin = (userData) => {
    setUser(userData)
  }

  const handleLogout = async () => {
    try {
      await signOut()
      setUser(null)
    } catch (err) {
      console.error("Logout error:", err)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {user ? (
        <>
          <Navbar 
            userEmail={user?.username} 
            onLogout={handleLogout} 
          />
          <Dashboard />
        </>
      ) : (
        <AuthPage onLogin={handleLogin} />
      )}
    </div>
  )
}