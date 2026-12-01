import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"
import { ExperienceCard } from "../components/ExperienceCard"
import { PageIntro } from "../components/PageIntro"
import { Reveal } from "../components/Reveal"
import { PageMeta } from "../lib/seo"
import { imageLibrary, siteContent } from "../content/site"

const breadcrumbs = [
  { label: "Início", href: "/" },
  { label: "Experiências", href: "/experiencias" },
]

const experiences = [...siteContent.offers].sort((first, second) => first.priority - second.priority)
const experienceCardImages = {
  "energy-flow": imageLibrary.homeEnergyFlow,
  imersao: imageLibrary.homeImmersion,
  workshop: imageLibrary.homeWorkshop,
  advertising: imageLibrary.advertising,
  talks: imageLibrary.talks,
}

export default function ExperiencesPage() {
  return (
    <main id="conteudo">
      <PageMeta {...siteContent.seo.experiences} breadcrumbs={breadcrumbs} />
      <PageIntro
        eyebrow="Experiências e projetos"
        title="Conhecimento também pode virar movimento."
        description="Experiências, projetos e possibilidades de parceria — com formatos e objetivos próprios."
        image={imageLibrary.workshop}
        imagePosition="center 38%"
        breadcrumbs={breadcrumbs}
      />

      <section className="section section-sand experiences-hub">
        <div className="page-container">
          <Reveal className="section-heading section-heading--split">
            <div>
              <p className="eyebrow">Escolha o caminho que conversa com seu momento</p>
              <h2>Cinco caminhos. Entregas diferentes.</h2>
            </div>
            <p className="section-heading__description">As informações de datas, disponibilidade e condições são confirmadas nos canais oficiais de cada experiência.</p>
          </Reveal>

          <div className="experiences-hub__grid">
            {experiences.map((experience, index) => (
              <Reveal className="experiences-hub__item" key={experience.id} delay={index * 45}>
                <ExperienceCard experience={experience} image={experienceCardImages[experience.id]} size="medium" index={index} />
              </Reveal>
            ))}
          </div>

          <Reveal className="energy-distinction">
            <div>
              <p className="eyebrow">Uma distinção importante</p>
              <h2>Energy Flow gravado não é Energy Flow Experience.</h2>
            </div>
            <div className="energy-distinction__columns">
              <p><strong>Energy Flow</strong><br />Jornada digital gravada, organizada em quatro módulos, para acompanhar no próprio ritmo.</p>
              <p><strong>Energy Flow Experience</strong><br />Projeto relacionado, com encontros presenciais. É uma experiência diferente do curso digital.</p>
            </div>
          </Reveal>

          <div className="experiences-hub__footer">
            <p>Quer conversar antes de escolher?</p>
            <Link className="text-link" to="/contato">Fale com a central <ArrowUpRight aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </main>
  )
}
