import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"
import { ActionLink } from "./ActionLink"
import { siteContent } from "../content/site"

export function FloatingWhatsAppButton() {
  const location = useLocation()
  const [isFloatingActionObscured, setIsFloatingActionObscured] = useState(false)

  useEffect(() => {
    const root = document.getElementById("root") ?? document.body
    let visibilityObserver: IntersectionObserver | null = null

    const observeCollisionZones = () => {
      visibilityObserver?.disconnect()
      const zones = root.querySelectorAll(".contact-form-wrap, .experience-carousel, .mobile-sticky-cta, .home-service-grid, .channel-cards-grid")
      if (zones.length === 0) {
        setIsFloatingActionObscured(false)
        return
      }

      const intersectingZones = new Set<Element>()
      visibilityObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) intersectingZones.add(entry.target)
          else intersectingZones.delete(entry.target)
        })
        setIsFloatingActionObscured(intersectingZones.size > 0)
      }, { rootMargin: "-78px 0px 0px 0px", threshold: 0 })
      zones.forEach((zone) => visibilityObserver?.observe(zone))
    }

    const mutationObserver = new MutationObserver(observeCollisionZones)
    mutationObserver.observe(root, { childList: true, subtree: true })
    observeCollisionZones()

    return () => {
      mutationObserver.disconnect()
      visibilityObserver?.disconnect()
    }
  }, [location.pathname])

  if (isFloatingActionObscured) return null

  return (
    <ActionLink
      label="Falar com a central pelo WhatsApp"
      href={siteContent.centralContact.href}
      fallback={siteContent.centralContact.fallback}
      event="click_whatsapp"
      eventProperties={{ origem: "botao_flutuante" }}
      variant="primary"
      className="floating-whatsapp"
      showArrow={false}
    >
      <>
        <img className="floating-whatsapp__icon" src="/whatsapp-mono.svg" alt="" aria-hidden="true" />
        <span className="sr-only">Falar com a central pelo WhatsApp</span>
      </>
    </ActionLink>
  )
}
