import { useParams } from "react-router-dom"
import { ActionLink } from "../components/ActionLink"
import { ExperienceCarousel } from "../components/ExperienceCarousel"
import { ExperiencePageHero } from "../components/ExperiencePageHero"
import { Reveal } from "../components/Reveal"
import { NotFoundPage } from "./NotFoundPage"
import { PageMeta } from "../lib/seo"
import { createWhatsAppLink, experienceGalleries, officialWhatsApp, siteContent } from "../content/site"

const offerSeo = {
  workshop: siteContent.seo.workshop,
  energyFlow: siteContent.seo.energyFlow,
  immersion: siteContent.seo.immersion,
  advertising: siteContent.seo.advertising,
  talks: siteContent.seo.talks,
} as const

export default function ExperienceDetailPage() {
  const { slug } = useParams()
  const experience = siteContent.offers.find((offer) => offer.slug === slug)

  if (!experience) return <NotFoundPage />

  const breadcrumbs = [
    { label: "Início", href: "/" },
    { label: "Experiências", href: "/experiencias" },
    { label: experience.shortTitle, href: experience.route },
  ]
  const pageSeo = offerSeo[experience.seo]
  const gallery = experience.id === "imersao"
    ? experienceGalleries.immersion
    : experience.id === "workshop"
      ? experienceGalleries.workshop
      : null
  const hasStickyCta = experience.id !== "imersao"

  return (
    <main id="conteudo" className={`experience-detail-page${hasStickyCta ? "" : " experience-detail-page--no-sticky"}`}>
      <PageMeta {...pageSeo} breadcrumbs={breadcrumbs} />
      {gallery ? (
        <ExperiencePageHero title={experience.title}>
          <ExperienceCarousel images={gallery} label={experience.title} />
        </ExperiencePageHero>
      ) : (
        <ExperiencePageHero
          title={experience.title}
          image={experience.image}
          imagePosition={experience.id === "workshop" ? "center 42%" : undefined}
        />
      )}

      <section className="section section-sand experience-detail">
        <div className="page-container experience-detail__grid">
          <div className="experience-detail__content">
            <Reveal className="experience-detail__summary">
              <p>{experience.summary}</p>
            </Reveal>
            <Reveal className="detail-copy-block">
              <p className="eyebrow">Ponto de partida</p>
              <h2>Para quem é</h2>
              <p>{experience.audience}</p>
            </Reveal>
            <Reveal className="detail-copy-block" delay={80}>
              <p className="eyebrow">O formato</p>
              <h2>O que acontece</h2>
              <p>{experience.whatHappens}</p>
            </Reveal>

            {experience.id === "energy-flow" && (
              <Reveal className="detail-distinction" delay={100}>
                <p className="eyebrow">Energy Flow e Energy Flow Experience</p>
                <p>Esta página apresenta o Energy Flow gravado: um curso digital de quatro módulos. Energy Flow Experience é um projeto relacionado, mas diferente, com encontros presenciais.</p>
              </Reveal>
            )}

            <Reveal className="detail-faq" delay={120}>
              <p className="eyebrow">Informações essenciais</p>
              <h2>Perguntas frequentes</h2>
              <div className="faq-list">
                {experience.faqs.map((item) => (
                  <details className="faq-item" key={item.question}>
                    <summary>{item.question}<span aria-hidden="true">+</span></summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>

          <aside className="experience-detail__aside">
            <div className="included-panel">
              <p className="eyebrow">O que está incluído</p>
              <h2>O que você encontra nesta experiência.</h2>
              <ul>
                {experience.included.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <ActionLink
                label={experience.cta.label}
                href={experience.cta.href}
                fallback={experience.cta.fallback}
                event={experience.cta.event}
                eventProperties={{ origem: "pagina_experiencia" }}
                variant="primary"
                className="included-panel__action"
              />
              {experience.id === "workshop" && (
                <ActionLink
                  label="Inscrever-se"
                  href={createWhatsAppLink("Olá, Jamilly! Tenho interesse em participar da experiência Como Transformar Recursos em Renda. Gostaria de receber mais informações sobre a inscrição.")}
                  fallback={officialWhatsApp.href}
                  event="click_whatsapp"
                  eventProperties={{ origem: "pagina_recursos_em_renda" }}
                  variant="outline"
                  className="included-panel__action included-panel__action--secondary"
                />
              )}
              {experience.cta.note && <p className="action-note">{experience.cta.note}</p>}
              <p className="price-note">Valores não exibidos neste site. Consulte a página oficial ou a central.</p>
            </div>
          </aside>
        </div>
      </section>

      {hasStickyCta && (
        <section className="mobile-sticky-cta" aria-label="Ação da experiência">
          <ActionLink
            label={experience.cta.label}
            href={experience.cta.href}
            fallback={experience.cta.fallback}
            event={experience.cta.event}
            eventProperties={{ origem: "cta_fixo_mobile" }}
            variant="light"
          />
        </section>
      )}
    </main>
  )
}
