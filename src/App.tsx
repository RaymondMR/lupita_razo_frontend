import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { scrollToId } from './lib/scroll'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import PrivacyPage from './pages/PrivacyPage'

/**
 * Gestiona el scroll al cambiar de ruta: si la navegación pidió una ancla
 * (AnchorLink desde otra página), hace scroll a ella tras el montaje;
 * si no, vuelve al inicio de la página.
 */
function ScrollManager() {
  const { pathname, state } = useLocation()

  useEffect(() => {
    const target = (state as { scrollTo?: string } | null)?.scrollTo
    if (target) {
      requestAnimationFrame(() => {
        scrollToId(target)
        window.history.replaceState(null, '', `#${target}`)
      })
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, state])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <div className="flex min-h-svh flex-col bg-bg-page">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-input focus:bg-accent focus:px-4 focus:py-2 focus:font-semibold focus:text-accent-foreground"
        >
          Saltar al contenido principal
        </a>
        <Header />
        <main id="contenido" className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/aviso-privacidad" element={<PrivacyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
