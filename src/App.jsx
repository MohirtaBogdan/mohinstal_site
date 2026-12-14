import { useCallback, useEffect, useState } from 'react'
import AerConditionatPage from './components/AerConditionatPage'
import CentraleTermicePage from './components/CentraleTermicePage'
import ContactPage from './components/ContactPage'
import DespreNoiPage from './components/DespreNoiPage'
import Footer from './components/Footer'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import HidrofoareSiPompePage from './components/HidrofoareSiPompePage'
import IncalzireInPardosealaPage from './components/IncalzireInPardosealaPage'
import LocatiiPage from './components/LocatiiPage'
import PanouriSolarePage from './components/PanouriSolarePage'
import PompeDeCalduraPage from './components/PompeDeCalduraPage'
import ProcessSection from './components/ProcessSection'
import ServicesSection from './components/ServicesSection'
import ServiciiPage from './components/ServiciiPage'
import { WhatsAppIcon } from './components/Icons'
import TestimonialsSection from './components/TestimonialsSection'

const PAGE_TITLES = {
  '/': 'MOHINSTAL | Instalații termice și sanitare profesionale',
  '/servicii': 'Servicii profesionale de instalații termice | MOHINSTAL',
  '/servicii/aer-conditionat':
    'Aer condiționat | Beneficii, Montaj, Ghid complet - MOHINSTAL',
  '/servicii/panouri-solare':
    'Panouri solare | Soluția Eficientă pentru încălzirea ecologică a apei - MOHINSTAL',
  '/servicii/centrale-termice':
    'Centrale termice | Beneficii, Confort și Montaj - MOHINSTAL',
  '/servicii/hidrofoare-si-pompe':
    'Hidrofoare și pompe | Controlul Perfect al Apei - MOHINSTAL',
  '/servicii/pompe-de-caldura':
    'Pompe de căldură | Soluția Modernă și Ecologică - MOHINSTAL',
  '/servicii/incalzire-in-pardoseala':
    'Încălzire în pardoseala | Confort, Eficiență și Design - MOHINSTAL',
  '/despre-noi': 'Despre Mohinstal | Experți în instalații termice și sanitare',
  '/contact': 'Contact Mohinstal | Instalații Termice și Sanitare',
  '/locatii': 'Locații Mohinstal | Servicii de instalații termice și sanitare',
}

const BASE_PREFIX = import.meta.env.BASE_URL.replace(/\/$/, '')

function stripBase(pathname) {
  if (BASE_PREFIX && pathname.startsWith(BASE_PREFIX)) {
    return pathname.slice(BASE_PREFIX.length) || '/'
  }
  return pathname || '/'
}

function normalizePath(pathname) {
  const path = stripBase(pathname)
  if (path.startsWith('/servicii/aer-conditionat')) {
    return '/servicii/aer-conditionat'
  }
  if (path.startsWith('/servicii/panouri-solare')) {
    return '/servicii/panouri-solare'
  }
  if (path.startsWith('/servicii/centrale-termice')) {
    return '/servicii/centrale-termice'
  }
  if (path.startsWith('/servicii/hidrofoare-si-pompe')) {
    return '/servicii/hidrofoare-si-pompe'
  }
  if (path.startsWith('/servicii/pompe-de-caldura')) {
    return '/servicii/pompe-de-caldura'
  }
  if (path.startsWith('/servicii/incalzire-in-pardoseala')) {
    return '/servicii/incalzire-in-pardoseala'
  }
  if (path.startsWith('/servicii')) return '/servicii'
  if (path.startsWith('/despre-noi')) return '/despre-noi'
  if (path.startsWith('/contact')) return '/contact'
  if (path.startsWith('/locatii')) return '/locatii'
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
    const nextPathname = `${BASE_PREFIX}${targetPath}`
    const nextHash = hash ? `#${hash}` : ''
    const nextUrl = `${nextPathname}${nextHash}`

    if (window.location.pathname !== nextPathname || window.location.hash !== nextHash) {
      window.history.pushState({}, '', nextUrl)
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
        {currentPath === '/servicii/aer-conditionat' ? (
          <AerConditionatPage onNavigate={navigate} />
        ) : currentPath === '/servicii/panouri-solare' ? (
          <PanouriSolarePage onNavigate={navigate} />
        ) : currentPath === '/servicii/centrale-termice' ? (
          <CentraleTermicePage onNavigate={navigate} />
        ) : currentPath === '/servicii/hidrofoare-si-pompe' ? (
          <HidrofoareSiPompePage onNavigate={navigate} />
        ) : currentPath === '/servicii/pompe-de-caldura' ? (
          <PompeDeCalduraPage onNavigate={navigate} />
        ) : currentPath === '/servicii/incalzire-in-pardoseala' ? (
          <IncalzireInPardosealaPage onNavigate={navigate} />
        ) : currentPath === '/servicii' ? (
          <ServiciiPage onNavigate={navigate} />
        ) : currentPath === '/despre-noi' ? (
          <DespreNoiPage />
        ) : currentPath === '/contact' ? (
          <ContactPage />
        ) : currentPath === '/locatii' ? (
          <LocatiiPage onNavigate={navigate} />
        ) : (
          <>
            <HeroSection />
            <ServicesSection onNavigate={navigate} />
            <ProcessSection />
            <TestimonialsSection />
          </>
        )}
      </main>
      <Footer onNavigate={navigate} />
      <a
        href="https://wa.me/40768382660"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactează-ne pe WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#1ebe57] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  )
}
