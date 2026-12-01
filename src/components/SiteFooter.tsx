import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"
import { ActionLink } from "./ActionLink"
import { useCookieConsent } from "./CookieConsent"
import { siteContent } from "../content/site"
import { trackEvent } from "../config/tracking"

export function PreFooterContact() {
  return (
    <section className="pre-footer-contact" aria-labelledby="pre-footer-contact-heading">
      <div className="pre-footer-contact__inner page-container">
        <div className="pre-footer-contact__content">
          <h2 id="pre-footer-contact-heading">{siteContent.footer.contactHeading}</h2>
          <p>Use a central de atendimento para assuntos profissionais, eventos e parcerias.</p>
        </div>
        <Link to="/contato" className="footer-inline-link">Ir para contato <ArrowUpRight aria-hidden="true" /></Link>
      </div>
    </section>
  )
}

export function SiteFooter() {
  const { openPreferences } = useCookieConsent()
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="site-footer__main page-container">
        <div className="footer-brand-column">
          <Link className="brand-mark brand-mark--footer" to="/" aria-label="Jamilly Pacheco — página inicial">
            <span>Jamilly</span>
            <span>Pacheco</span>
          </Link>
          <p className="footer-brand-copy">{siteContent.brand.footerLine}</p>
          <ActionLink
            label={siteContent.centralContact.label}
            href={siteContent.centralContact.href}
            fallback={siteContent.centralContact.fallback}
            event="click_whatsapp"
            eventProperties={{ origem: "rodape" }}
            variant="light"
            className="footer-contact-button"
          />
          <p className="footer-contact-note">{siteContent.centralContact.note}</p>
        </div>

        <div className="footer-column">
          <h2>{siteContent.footer.navigationHeading}</h2>
          <ul>
            {siteContent.navigation.map((item) => (
              <li key={item.href}><Link to={item.href}>{item.label}</Link></li>
            ))}
          </ul>
        </div>

        <div className="footer-column footer-experiences-column">
          <h2>{siteContent.footer.experiencesHeading}</h2>
          <ul>
            {[...siteContent.offers].sort((first, second) => first.priority - second.priority).map((experience) => {
              const destination = experience.id === "energy-flow" ? experience.cta.href : experience.route
              return (
                <li key={experience.id}>
                  {/^https?:\/\//i.test(destination) ? (
                    <a href={destination} target="_blank" rel="noreferrer noopener">
                      {experience.title}<ArrowUpRight aria-hidden="true" />
                    </a>
                  ) : (
                    <Link to={destination}>{experience.title}</Link>
                  )}
                </li>
              )
            })}
          </ul>
        </div>

        <div className="footer-column">
          <h2>{siteContent.footer.legalHeading}</h2>
          <ul>
            {siteContent.footer.legalLinks.map((item) => (
              <li key={item.href}><Link to={item.href}>{item.label}</Link></li>
            ))}
            <li><button type="button" className="footer-text-button" onClick={openPreferences}>Preferências de cookies</button></li>
          </ul>
        </div>

        <div className="footer-column footer-channel-column">
          <h2>{siteContent.footer.channelsHeading}</h2>
          <ul>
            {siteContent.channels.map((channel) => (
              <li key={channel.id}>
                <a
                  href={channel.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  onClick={() => trackEvent("click_canal", { canal: channel.id, nome: channel.name })}
                >
                  {channel.name}<ArrowUpRight aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="site-footer__bottom page-container">
        <p>© {year} {siteContent.brand.name}. Todos os direitos reservados.</p>
        <p>{siteContent.footer.rights}</p>
        <p className="site-footer__credit">Site desenvolvido por <strong>Wavelabs Performance</strong>.</p>
      </div>
    </footer>
  )
}
