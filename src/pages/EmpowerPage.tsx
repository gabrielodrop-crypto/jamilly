import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"
import { ActionLink } from "../components/ActionLink"
import { PageIntro } from "../components/PageIntro"
import { Reveal } from "../components/Reveal"
import { PageMeta } from "../lib/seo"
import { imageLibrary, siteContent } from "../content/site"

const breadcrumbs = [
  { label: "Início", href: "/" },
  { label: "Empower Company", href: "/empower-company" },
]

export default function EmpowerPage() {
  const empower = siteContent.empowerment

  return (
    <main id="conteudo">
      <PageMeta {...siteContent.seo.empower} breadcrumbs={breadcrumbs} />
      <PageIntro
        eyebrow={empower.eyebrow}
        title={empower.title}
        description={empower.introduction}
        image={empower.communityImage}
        imagePosition="center 46%"
        breadcrumbs={breadcrumbs}
      />

      <section className="section section-sand empower-founder">
        <div className="page-container empower-founder__grid">
          <Reveal className="empower-founder__copy">
            <p className="eyebrow">Jamilly Pacheco · Fundadora</p>
            <h2>{empower.founderHeading}</h2>
            <p>{empower.founderCopy}</p>
            <Link className="text-link" to="/sobre">Conheça a trajetória <ArrowUpRight aria-hidden="true" /></Link>
          </Reveal>
          <Reveal className="empower-founder__visual" delay={100}>
            <figure>
              <img src={imageLibrary.portraitWindow.src} alt={imageLibrary.portraitWindow.alt} width={imageLibrary.portraitWindow.width} height={imageLibrary.portraitWindow.height} loading="lazy" />
              <figcaption>Jamilly Pacheco · fundadora da Empower Company</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="section section-champagne empower-community">
        <div className="page-container empower-community__grid">
          <Reveal className="empower-community__visual">
            <figure>
              <img src={empower.communityImage.src} alt={empower.communityImage.alt} width={empower.communityImage.width} height={empower.communityImage.height} loading="lazy" />
              <figcaption>Um registro de encontro e troca.</figcaption>
            </figure>
          </Reveal>
          <Reveal className="empower-community__copy" delay={100}>
            <p className="eyebrow">Comunidade Empower</p>
            <h2>{empower.communityHeading}</h2>
            <p>{empower.communityCopy}</p>
            <ActionLink
              label={empower.communityAction.label}
              href={empower.communityAction.href}
              fallback={empower.communityAction.fallback}
              event={empower.communityAction.event}
              eventProperties={{ origem: "pagina_empower" }}
              variant="outline"
            />
            {!empower.communityAction.href && <p className="action-note">{empower.communityAction.note}</p>}
          </Reveal>
        </div>
      </section>

      <section className="empower-cta section-wine">
        <div className="page-container empower-cta__inner">
          <p className="eyebrow eyebrow--light">Conheça o que está em movimento</p>
          <h2>Projetos diferentes, conectados por uma mesma vontade de construir.</h2>
          <ActionLink label="Explorar experiências" href="/experiencias" variant="light" />
        </div>
      </section>
    </main>
  )
}
