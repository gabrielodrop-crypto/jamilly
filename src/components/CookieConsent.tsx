import { createContext, useCallback, useContext, useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react"
import { Button } from "../../components/ui/button"
import { updateConsentMode, type ConsentPreferences } from "../config/tracking"

const consentCookieName = "jamilly_site_consent"
const defaultPreferences: ConsentPreferences = { necessary: true, analytics: false, marketing: false }

type CookieConsentContextValue = {
  openPreferences: () => void
}

const CookieConsentContext = createContext<CookieConsentContextValue | null>(null)

function readSavedPreferences(): ConsentPreferences | null {
  const savedCookie = document.cookie.split("; ").find((cookie) => cookie.startsWith(`${consentCookieName}=`))
  if (!savedCookie) return null

  try {
    const savedValue = JSON.parse(decodeURIComponent(savedCookie.slice(consentCookieName.length + 1))) as Partial<ConsentPreferences>
    return {
      necessary: true,
      analytics: savedValue.analytics === true,
      marketing: savedValue.marketing === true,
    }
  } catch {
    return null
  }
}

function savePreferencesCookie(preferences: ConsentPreferences) {
  const secureFlag = window.location.protocol === "https:" ? "; Secure" : ""
  const cookieValue = encodeURIComponent(JSON.stringify(preferences))
  document.cookie = `${consentCookieName}=${cookieValue}; Max-Age=15552000; Path=/; SameSite=Lax${secureFlag}`
}

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<ConsentPreferences>(defaultPreferences)
  const [isVisible, setIsVisible] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const [draft, setDraft] = useState<ConsentPreferences>(defaultPreferences)

  useEffect(() => {
    const savedPreferences = readSavedPreferences()
    if (savedPreferences) {
      setPreferences(savedPreferences)
      setDraft(savedPreferences)
      updateConsentMode(savedPreferences)
    } else {
      setIsVisible(true)
    }
  }, [])

  const openPreferences = useCallback(() => {
    setDraft(preferences)
    setIsExpanded(true)
    setIsVisible(true)
  }, [preferences])

  const savePreferences = useCallback((nextPreferences: ConsentPreferences) => {
    const normalized = { ...nextPreferences, necessary: true as const }
    setPreferences(normalized)
    setDraft(normalized)
    setIsVisible(false)
    setIsExpanded(false)
    savePreferencesCookie(normalized)
    updateConsentMode(normalized)
  }, [])

  const value = useMemo(() => ({ openPreferences }), [openPreferences])

  return (
    <CookieConsentContext.Provider value={value}>
      {children}
      {isVisible && (
        <aside className={`cookie-banner ${isExpanded ? "cookie-banner--expanded" : ""}`} aria-label="Preferências de cookies" aria-live="polite">
          <div className="cookie-banner__copy">
            <p className="eyebrow">Sua privacidade importa</p>
            <h2>Você escolhe o que fica ativo.</h2>
            <p>Usamos cookies necessários para lembrar sua escolha. Análise e marketing ficam desativados até que você permita.</p>
          </div>

          {isExpanded && (
            <form id="cookie-preferences-form" className="cookie-preferences" onSubmit={(event: FormEvent<HTMLFormElement>) => {
              event.preventDefault()
              savePreferences(draft)
            }}>
              <p className="cookie-preferences__necessary"><strong>Necessários</strong><span>Sempre ativos para o funcionamento e o registro da sua preferência.</span></p>
              <label className="cookie-toggle">
                <input
                  type="checkbox"
                  checked={draft.analytics}
                  onChange={(event) => setDraft((current) => ({ ...current, analytics: event.target.checked }))}
                />
                <span><strong>Análise</strong><small>Ajuda a entender como as páginas são utilizadas.</small></span>
              </label>
              <label className="cookie-toggle">
                <input
                  type="checkbox"
                  checked={draft.marketing}
                  onChange={(event) => setDraft((current) => ({ ...current, marketing: event.target.checked }))}
                />
                <span><strong>Marketing</strong><small>Permite mensuração e recursos de publicidade configurados.</small></span>
              </label>
            </form>
          )}

          <div className="cookie-banner__actions">
            {isExpanded ? (
              <>
                <Button type="button" variant="outline" size="lg" className="cookie-button cookie-button--outline" onClick={() => savePreferences(defaultPreferences)}>
                  Apenas necessários
                </Button>
                <Button type="submit" form="cookie-preferences-form" variant="default" size="lg" className="cookie-button cookie-button--primary">
                  Salvar preferências
                </Button>
                <Button type="button" variant="secondary" size="lg" className="cookie-button cookie-button--light" onClick={() => savePreferences({ necessary: true, analytics: true, marketing: true })}>
                  Aceitar todos
                </Button>
              </>
            ) : (
              <>
                <Button type="button" variant="outline" size="lg" className="cookie-button cookie-button--outline" onClick={() => savePreferences(defaultPreferences)}>
                  Apenas necessários
                </Button>
                <Button type="button" variant="ghost" size="lg" className="cookie-button cookie-button--outline" aria-expanded={isExpanded} onClick={openPreferences}>
                  Preferências
                </Button>
                <Button type="button" variant="default" size="lg" className="cookie-button cookie-button--primary" onClick={() => savePreferences({ necessary: true, analytics: true, marketing: true })}>
                  Aceitar todos
                </Button>
              </>
            )}
          </div>
          <p className="cookie-banner__legal">Leia a <a href="/politica-de-cookies">Política de Cookies</a>.</p>
        </aside>
      )}
    </CookieConsentContext.Provider>
  )
}

export function useCookieConsent() {
  const context = useContext(CookieConsentContext)
  if (!context) throw new Error("useCookieConsent deve ser usado dentro de CookieConsentProvider.")
  return context
}
