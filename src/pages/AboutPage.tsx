import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"
import { ActionLink } from "../components/ActionLink"
import { PageIntro } from "../components/PageIntro"
import { Reveal } from "../components/Reveal"
import { PageMeta } from "../lib/seo"
import { imageLibrary, siteContent } from "../content/site"

const breadcrumbs = [
  { label: "Início", href: "/" },
  { label: "Sobre", href: "/sobre" },
]

export default function AboutPage() {
  const story = siteContent.about

  return (
    <main id="conteudo">
      <PageMeta {...siteContent.seo.about} breadcrumbs={breadcrumbs} />
      <PageIntro
        eyebrow="Minha trajetória"
        title={story.title}
        description={story.introduction}
        image={imageLibrary.portraitWhite}
        imagePosition="center 22%"
        breadcrumbs={breadcrumbs}
      />

      <section className="section section-sand story-timeline">
        <div className="page-container story-timeline__grid">
          <Reveal className="story-timeline__intro">
            <p className="eyebrow">Um caminho construído etapa por etapa</p>
            <h2>O trabalho mudou de forma. A vontade de construir, não.</h2>
            <Link className="text-link" to="/empower-company">Conheça a Empower Company <ArrowUpRight aria-hidden="true" /></Link>
          </Reveal>
          <div className="timeline-list">
            {story.timeline.map((item, index) => (
              <Reveal className="timeline-item" key={item.title} delay={index * 65}>
                <span className="timeline-item__line" aria-hidden="true" />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-wine history-records">
        <div className="page-container">
          <Reveal className="section-heading section-heading--light history-records__heading">
            <p className="eyebrow eyebrow--light">Registros de outros começos</p>
            <h2>O passado também faz parte da construção.</h2>
          </Reveal>
          <div className="history-records__grid">
            {story.historyImages.map((item, index) => (
              <Reveal className={`history-record history-record--${index + 1}`} key={item.image.name} delay={index * 100}>
                <figure>
                  <img src={item.image.src} alt={item.image.alt} width={item.image.width} height={item.image.height} loading="lazy" />
                  <figcaption>{item.caption}</figcaption>
                </figure>
                <p className="history-record__label">{index === 0 ? "Primeiros passos profissionais" : "Massoterapia e trabalho próprio"}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-champagne motherhood-section">
        <div className="page-container">
          <div className="motherhood-section__intro">
            <Reveal>
              <p className="eyebrow">Vida e identidade</p>
              <h2>{story.maternityHeading}</h2>
            </Reveal>
            <Reveal delay={100}>
              <p>{story.maternityCopy}</p>
            </Reveal>
          </div>
          <div className="motherhood-gallery">
            {story.maternityImages.map((item, index) => (
              <Reveal className={`motherhood-gallery__item motherhood-gallery__item--${index + 1}`} key={item.image.name} delay={index * 100}>
                <figure>
                  <img src={item.image.src} alt={item.image.alt} width={item.image.width} height={item.image.height} loading="lazy" />
                  <figcaption>{item.caption}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <div className="about-next-link">
            <p>Uma história pessoal também pode abrir espaço para novas formas de trabalhar.</p>
            <ActionLink label="Conheça as experiências" href="/experiencias" variant="outline" />
          </div>
        </div>
      </section>
    </main>
  )
}
