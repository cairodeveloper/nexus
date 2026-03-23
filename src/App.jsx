import { useState, useEffect } from 'react'
import { BrowserRouter, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import LoadingScreen from './components/LoadingScreen'
import CustomCursor from './components/CustomCursor'
import AnimatedRoutes from './components/PageTransition'

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function AppContent() {
  return (
    <div className="min-h-screen flex flex-col bg-bg text-white">
      <Navbar />
      <main className="flex-1">
        <AnimatedRoutes />
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)

  return (
    <BrowserRouter>
      <CustomCursor />
      {loading && <LoadingScreen onDone={() => setLoading(false)} />}
      <ScrollTop />
      <AppContent />
    </BrowserRouter>
  )
}
