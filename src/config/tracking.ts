export type ConsentPreferences = {
  necessary: true
  analytics: boolean
  marketing: boolean
}

type DataLayerEvent = Record<string, unknown> & { event: string }

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

const configuredGtmId = import.meta.env.VITE_GTM_ID?.trim() ?? ""

export const trackingConfig = {
  gtmId: configuredGtmId || "GTM-XXXXXXX",
  ga4MeasurementId: import.meta.env.VITE_GA4_ID?.trim() || "G-XXXXXXXXXX",
}

export function initializeTracking() {
  window.dataLayer = window.dataLayer ?? []
  if (!window.gtag) {
    window.gtag = (...args: unknown[]) => window.dataLayer?.push(args)
  }

  const isConfiguredGtm = /^GTM-[A-Z0-9]+$/.test(trackingConfig.gtmId) && trackingConfig.gtmId !== "GTM-XXXXXXX"
  if (!isConfiguredGtm || document.querySelector("script[data-site-gtm]")) return

  const script = document.createElement("script")
  script.async = true
  script.dataset.siteGtm = "true"
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(trackingConfig.gtmId)}`
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" })
  document.head.appendChild(script)
}

export function updateConsentMode(preferences: ConsentPreferences) {
  const consentUpdate = {
    analytics_storage: preferences.analytics ? "granted" : "denied",
    ad_storage: preferences.marketing ? "granted" : "denied",
    ad_user_data: preferences.marketing ? "granted" : "denied",
    ad_personalization: preferences.marketing ? "granted" : "denied",
    functionality_storage: "granted",
    security_storage: "granted",
  }

  window.gtag?.("consent", "update", consentUpdate)
  window.dataLayer?.push({ event: "cookie_consent_updated", ...consentUpdate })
}

export function trackEvent(event: string, properties: Record<string, unknown> = {}) {
  const dataLayerEvent: DataLayerEvent = { event, ...properties }
  window.dataLayer?.push(dataLayerEvent)
}
