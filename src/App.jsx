import { useCallback, useEffect, useState } from 'react'
import ContactPage from './components/ContactPage'
import DespreNoiPage from './components/DespreNoiPage'
import Footer from './components/Footer'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import ProcessSection from './components/ProcessSection'
import ServicesSection from './components/ServicesSection'
import TestimonialsSection from './components/TestimonialsSection'

const PAGE_TITLES = {
  '/': 'MOHINSTAL | Instalații termice și sanitare profesionale',
  '/despre-noi': 'Despre Mohinstal | Experți în instalații termice și sanitare',
  '/contact': 'Contact Mohinstal | Instalații Termice și Sanitare',
}

function normalizePath(pathname) {
  if (pathname.startsWith('/despre-noi')) return '/despre-noi'
  if (pathname.startsWith('/contact')) return '/contact'
  return '/'
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(() =>
    normalizePath(window.location.pathname)
  )

  useEffect(() => {
    document.title = PAGE_TITLES[currentPath] || PAGE_TITLES['/']
  }, [currentPath])

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname))
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = useCallback((to) => {
    const [rawPath, hash] = to.split('#')
    const targetPath = normalizePath(rawPath || '/')

    if (window.location.pathname !== rawPath || window.location.hash !== (hash ? `#${hash}` : '')) {
      window.history.pushState({}, '', to)
    }

    setCurrentPath(targetPath)

    if (hash) {
      requestAnimationFrame(() => {
        const targetEl = document.getElementById(hash)
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth' })
        }
      })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0f0f24]">
      <Header currentPath={currentPath} onNavigate={navigate} />
      <main className="flex-1">
        {currentPath === '/despre-noi' ? (
          <DespreNoiPage />
        ) : currentPath === '/contact' ? (
          <ContactPage />
        ) : (
          <>
            <HeroSection />
            <ServicesSection />
            <ProcessSection />
            <TestimonialsSection />
          </>
        )}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  )
}
