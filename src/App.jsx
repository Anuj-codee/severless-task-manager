import './components/aws-config'
import { useState } from 'react'
import AuthPage from './components/AuthPage'
import Dashboard from './components/Dashboard'
import Navbar from './components/Navbar'

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [userEmail, setUserEmail] = useState('')

  const handleLogin = (email) => {
    setUserEmail(email)
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setUserEmail('')
  }

  return (
    <div className="min-h-screen bg-background">
      {isAuthenticated ? (
        <>
          <Navbar userEmail={userEmail} onLogout={handleLogout} />
          <Dashboard />
        </>
      ) : (
        <AuthPage onLogin={handleLogin} />
      )}
    </div>
  )
}
