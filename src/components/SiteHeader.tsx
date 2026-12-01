import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { Link, NavLink, useLocation } from "react-router-dom"
import { ActionLink } from "./ActionLink"
import { siteContent } from "../content/site"

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const location = useLocation()
  const isHomePage = location.pathname === "/"

  useEffect(() => {
    const updateHeader = () => setIsScrolled(window.scrollY > 28)
    updateHeader()
    window.addEventListener("scroll", updateHeader, { passive: true })
    return () => window.removeEventListener("scroll", updateHeader)
  }, [])

  useEffect(() => {
    setIsMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!isMenuOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const focusableElements = () =>
      Array.from(menuRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [])
    requestAnimationFrame(() => focusableElements()[0]?.focus())

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false)
        return
      }
      if (event.key !== "Tab") return

      const focusable = focusableElements()
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = previousOverflow
      triggerRef.current?.focus()
    }
  }, [isMenuOpen])

  const renderNavigation = (mobile = false) => (
    <nav aria-label="Navegação principal" className={mobile ? "mobile-navigation" : "desktop-navigation"}>
      {siteContent.navigation.map((item) => (
        <NavLink
          key={item.href}
          to={item.href}
          onClick={mobile ? () => setIsMenuOpen(false) : undefined}
          className={({ isActive }) => `nav-link ${isActive ? "is-active" : ""}`.trim()}
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  )

  return (
    <header className={`site-header ${isHomePage ? "site-header--home" : ""} ${isScrolled ? "is-scrolled" : ""}`}>
      <div className="site-header__inner page-container">
        <Link className="brand-mark" to="/" aria-label="Jamilly Pacheco — página inicial">
          <span>Jamilly</span>
          <span>Pacheco</span>
        </Link>

        {isHomePage && (
          <p className="site-header__tagline">
            {siteContent.home.eyebrow.split(", ").map((line, index) => (
              <span key={line}>{index === 0 ? `${line},` : line}</span>
            ))}
          </p>
        )}

        {renderNavigation()}

        <ActionLink
          label={siteContent.centralContact.label}
          href={siteContent.centralContact.href}
          fallback={siteContent.centralContact.fallback}
          event="click_whatsapp"
          eventProperties={{ origem: "cabecalho" }}
          variant="light"
          className="header-contact"
          showArrow={false}
        />

        <button
          ref={triggerRef}
          type="button"
          className="menu-trigger"
          aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="mobile-menu" id="mobile-menu" ref={menuRef} role="dialog" aria-modal="true" aria-labelledby="mobile-menu-title">
          <div className="mobile-menu__top">
            <p className="mobile-menu__brand" id="mobile-menu-title">Jamilly Pacheco</p>
            <button type="button" className="menu-trigger menu-trigger--close" aria-label="Fechar menu" onClick={() => setIsMenuOpen(false)}>
              <X aria-hidden="true" />
            </button>
          </div>
          {renderNavigation(true)}
          <ActionLink
            label={siteContent.centralContact.label}
            href={siteContent.centralContact.href}
            fallback={siteContent.centralContact.fallback}
            event="click_whatsapp"
            eventProperties={{ origem: "menu_mobile" }}
            variant="light"
            className="mobile-menu__contact"
          />
          <p className="mobile-menu__note">Comunicação · Empreendedorismo · Empower Company</p>
          <Link className="mobile-menu__back" to="/" onClick={() => setIsMenuOpen(false)}>
            Página inicial <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      )}
    </header>
  )
}
