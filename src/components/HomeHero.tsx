import { ChartNoAxesColumnIncreasing, Heart, Layers, MessageCircle } from "lucide-react"
import { ActionLink } from "./ActionLink"
import { siteContent } from "../content/site"

const pillars = [
  { title: "Comunicação", description: "que conecta, engaja e posiciona.", icon: MessageCircle },
  { title: "Negócios", description: "com estratégia, propósito e resultado.", icon: ChartNoAxesColumnIncreasing },
  { title: "Método", description: "aplicável, prático e transformador.", icon: Layers },
  { title: "Impacto", description: "real na sua vida, carreira e família.", icon: Heart },
]

export function HomeHero() {
  const home = siteContent.home

  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <div className="home-hero__main page-container">
        <figure className="home-hero__visual">
          <div className="home-hero__photo">
            <picture className="home-hero__picture">
              <source
                srcSet="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-2Ganj7aFr4AxUzqVM5cIEol0EcndpJ.png"
                media="(max-width: 479px)"
              />
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-VrL6bcYUTUUlMHzPsRruMCoyGFSZtL.png"
                alt={home.image.alt}
                width={home.image.width}
                height={home.image.height}
                loading="eager"
                fetchPriority="high"
              />
            </picture>
          </div>
        </figure>

        <div className="home-hero__copy">
          <span className="home-hero__rule" aria-hidden="true" />
          <h1 className="home-hero__title" id="home-hero-title">
            <span className="home-hero__title-lead">
              <span className="home-hero__title-line">Da</span>{" "}
              <span className="home-hero__title-line">potência</span>{" "}
              <span className="home-hero__title-line">pessoal à</span>
            </span>
            <em className="home-hero__title-accent">
              <span className="home-hero__title-line">construção</span>{" "}
              <span className="home-hero__title-line">de</span>{" "}
              <span className="home-hero__title-line">possibilidades.</span>
            </em>
          </h1>
          <p className="home-hero__introduction home-hero__introduction--desktop">{home.introduction}</p>
          <p className="home-hero__introduction home-hero__introduction--mobile">
            <span>Estratégia, comunicação e</span>{" "}
            <span>desenvolvimento para</span>{" "}
            <span>mulheres que desejam</span>{" "}
            <span>crescer com propósito,</span>{" "}
            <span>liberdade e resultado.</span>
          </p>
        </div>
      </div>

      <div className="home-hero__actions page-container">
        <ActionLink
          label={home.primaryAction.label}
          href={home.primaryAction.href}
          variant="primary"
          className="home-hero__primary-action"
        />
      </div>

      <ul className="home-hero__pillars page-container" aria-label="Quatro pilares da atuação">
        {pillars.map(({ title, description, icon: Icon }) => (
          <li key={title}>
            <Icon aria-hidden="true" />
            <strong>{title}</strong>
            <p>{description}</p>
          </li>
        ))}
      </ul>

      <div className="home-hero__about page-container">
        <div className="home-hero__about-copy">
          <h2>Quem sou eu</h2>
          <p>Comunicadora, empreendedora e fundadora da Empower Company.</p>
        </div>
        <ActionLink
          label={home.secondaryAction.label}
          href={home.secondaryAction.href}
          variant="outline"
          className="home-hero__about-action"
        />
      </div>

      <div className="home-hero__footer">
        <svg className="home-hero__wave" viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d="M0 64C170 20 343 21 514 53c203 38 342 56 535 17 151-31 290-33 391-10v80H0Z" fill="var(--hero-terracotta)" />
          <path d="M0 89c172-35 337-34 512-9 218 32 367 41 555 11 148-25 274-26 373-8v57H0Z" fill="var(--hero-wine)" />
        </svg>
        <p className="home-hero__signature">
          <span>Comunicadora</span>
          <span>Empreendedora</span>
          <span>Fundadora da Empower Company</span>
        </p>
      </div>
    </section>
  )
}
