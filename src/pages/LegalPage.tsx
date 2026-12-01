import { ArrowUpRight } from "lucide-react"
import { ActionLink } from "../components/ActionLink"
import { PageIntro } from "../components/PageIntro"
import { Reveal } from "../components/Reveal"
import { useCookieConsent } from "../components/CookieConsent"
import { PageMeta } from "../lib/seo"
import { siteContent } from "../content/site"

type LegalPageKey = keyof typeof siteContent.legal.pages

export default function LegalPage({ page }: { page: LegalPageKey }) {
  const content = siteContent.legal.pages[page]
  const { openPreferences } = useCookieConsent()
  const breadcrumbs = [
    { label: "Início", href: "/" },
    { label: content.title, href: content.path },
  ]

  return (
    <main id="conteudo" className="legal-page">
      <PageMeta title={`${content.title} | Jamilly Pacheco`} description={content.description} path={content.path} breadcrumbs={breadcrumbs} />
      <PageIntro
        eyebrow="Informações legais"
        title={content.title}
        description={siteContent.legal.reviewNotice}
        breadcrumbs={breadcrumbs}
      />
      <section className="section section-sand legal-section">
        <div className="page-container legal-section__grid">
          <aside className="legal-section__aside">
            <p className="eyebrow">Transparência e cuidado</p>
            <p>Este texto é uma base informativa. Dados institucionais, fornecedores e canais de atendimento precisam ser confirmados antes da publicação final.</p>
            {page === "cookies" && (
              <button className="text-link legal-preferences" type="button" onClick={openPreferences}>
                Rever preferências de cookies <ArrowUpRight aria-hidden="true" />
              </button>
            )}
          </aside>
          <div className="legal-copy">
            {content.sections.map((section, index) => (
              <Reveal className="legal-copy__section" key={section.heading} delay={index * 40}>
                <p className="eyebrow">Informação</p>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </Reveal>
            ))}
            <ActionLink label="Fale com a central" href="/contato" variant="outline" />
          </div>
        </div>
      </section>
    </main>
  )
}
