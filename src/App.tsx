import { lazy, Suspense, useEffect, useRef } from "react"
import { Route, Routes, useLocation } from "react-router-dom"
import { CookieConsentProvider } from "./components/CookieConsent"
import { FloatingWhatsAppButton } from "./components/FloatingWhatsAppButton"
import { PreFooterContact, SiteFooter } from "./components/SiteFooter"
import { SiteHeader } from "./components/SiteHeader"
import { initializeTracking, trackEvent } from "./config/tracking"

const HomePage = lazy(() => import("./pages/HomePage"))
const AboutPage = lazy(() => import("./pages/AboutPage"))
const ExperiencesPage = lazy(() => import("./pages/ExperiencesPage"))
const AdvertisingPage = lazy(() => import("./pages/AdvertisingPage"))
const TalksPage = lazy(() => import("./pages/TalksPage"))
const ExperienceDetailPage = lazy(() => import("./pages/ExperienceDetailPage"))
const EmpowerPage = lazy(() => import("./pages/EmpowerPage"))
const PortfolioPage = lazy(() => import("./pages/PortfolioPage"))
const ChannelsPage = lazy(() => import("./pages/ChannelsPage"))
const ContactPage = lazy(() => import("./pages/ContactPage"))
const LegalPage = lazy(() => import("./pages/LegalPage"))
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"))

function RouteEffects() {
  const location = useLocation()
  const lastPagePath = useRef("")

  useEffect(() => {
    initializeTracking()
  }, [])

  useEffect(() => {
    const pagePath = `${location.pathname}${location.search}${location.hash}`
    if (lastPagePath.current !== pagePath) {
      lastPagePath.current = pagePath
      window.requestAnimationFrame(() => {
        trackEvent("page_view", {
          page_path: pagePath,
          page_title: document.title,
          page_location: window.location.href,
        })
      })
    }

    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: "auto" })
      return
    }

    const targetId = location.hash.slice(1)
    const scrollToTarget = () => {
      const target = document.getElementById(targetId)
      if (!target) return false
      target.scrollIntoView({ behavior: "smooth" })
      return true
    }

    if (scrollToTarget()) return
    const observer = new MutationObserver(() => {
      if (scrollToTarget()) observer.disconnect()
    })
    observer.observe(document.getElementById("root") ?? document.body, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [location.pathname, location.search, location.hash])

  return null
}

function RouteLoading() {
  return <div className="route-loading" role="status">Abrindo conteúdo…</div>
}

export default function App() {
  return (
    <CookieConsentProvider>
      <RouteEffects />
      <SiteHeader />
      <Suspense fallback={<RouteLoading />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/sobre" element={<AboutPage />} />
          <Route path="/experiencias" element={<ExperiencesPage />} />
          <Route path="/experiencias/publicidade-e-parcerias" element={<AdvertisingPage />} />
          <Route path="/experiencias/palestras" element={<TalksPage />} />
          <Route path="/experiencias/:slug" element={<ExperienceDetailPage />} />
          <Route path="/empower-company" element={<EmpowerPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/canais" element={<ChannelsPage />} />
          <Route path="/contato" element={<ContactPage />} />
          <Route path="/politica-de-privacidade" element={<LegalPage page="privacy" />} />
          <Route path="/termos-de-uso" element={<LegalPage page="terms" />} />
          <Route path="/politica-de-cookies" element={<LegalPage page="cookies" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
      <PreFooterContact />
      <SiteFooter />
      <FloatingWhatsAppButton />
    </CookieConsentProvider>
  )
}
