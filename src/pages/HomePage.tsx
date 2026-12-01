import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"
import { ChannelsSection } from "../components/ChannelsSection"
import { HomeHero } from "../components/HomeHero"
import { HomeServiceCard, type HomeService } from "../components/HomeServiceCard"
import { Reveal } from "../components/Reveal"
import { ReviewsSection } from "../components/ReviewsSection"
import { PageMeta } from "../lib/seo"
import { imageLibrary, siteContent } from "../content/site"

const energyFlow = siteContent.offers.find((offer) => offer.id === "energy-flow")!
const immersion = siteContent.offers.find((offer) => offer.id === "imersao")!
const workshop = siteContent.offers.find((offer) => offer.id === "workshop")!
const advertising = siteContent.offers.find((offer) => offer.id === "advertising")!
const talks = siteContent.offers.find((offer) => offer.id === "talks")!

const homeServices: HomeService[] = [
  {
    id: "energy-flow",
    area: "energy",
    size: "medium",
    eyebrow: "Jornada gravada · 4 módulos",
    title: "Energy Flow",
    summary: "Quatro módulos gravados para acompanhar uma jornada de desenvolvimento pessoal no seu ritmo.",
    image: imageLibrary.homeEnergyFlow,
    imagePosition: "50% 24%",
    href: energyFlow.cta.href,
    actionLabel: "Conhecer experiência",
    event: energyFlow.cta.event,
  },
  {
    id: "imersao",
    area: "immersion",
    size: "compact",
    eyebrow: "Experiência individual",
    title: "Imersão que Transforma",
    summary: "Aprofundamento individual com encontros personalizados e plano de ação.",
    image: imageLibrary.homeImmersion,
    imagePosition: "50% 24%",
    href: immersion.route,
    actionLabel: "Conhecer experiência",
    event: "click_experience_detail",
  },
  {
    id: "workshop",
    area: "workshop",
    size: "large",
    eyebrow: "Workshop presencial",
    title: "Como transformar recursos em renda",
    summary: "Encontro presencial para transformar habilidades e recursos em caminhos de renda.",
    image: imageLibrary.homeWorkshop,
    imagePosition: "50% 30%",
    href: workshop.route,
    actionLabel: "Conhecer experiência",
    event: "click_experience_detail",
  },
  {
    id: "publicidade",
    area: "advertising",
    size: "compact",
    eyebrow: "PARCERIAS",
    title: "Publicidade e Parcerias",
    summary: advertising.summary,
    image: imageLibrary.advertising,
    imagePosition: "center",
    href: advertising.route,
    actionLabel: "Solicitar proposta",
    event: "click_experience_detail",
  },
  {
    id: "palestras",
    area: "talks",
    size: "compact",
    eyebrow: "PALCO",
    title: "Palestras",
    summary: talks.summary,
    image: imageLibrary.talks,
    imagePosition: "center",
    href: talks.route,
    actionLabel: "Solicitar proposta",
    event: "click_experience_detail",
  },
]

export default function HomePage() {
  const home = siteContent.home

  return (
    <main id="conteudo" className="home-page">
      <PageMeta {...siteContent.seo.home} />

      <HomeHero />

      <section className="section section-sand home-experiences" id="experiencias">
        <div className="page-container">
          <Reveal className="section-heading section-heading--split">
            <div>
              <p className="eyebrow">Escolhas para diferentes momentos</p>
              <h2>{home.experiencesHeading}<span className="heading-period">.</span></h2>
            </div>
            <Link className="text-link" to="/experiencias">Ver todas as experiências <ArrowUpRight aria-hidden="true" /></Link>
          </Reveal>

          <div className="home-service-grid">
            {homeServices.map((service, index) => (
              <Reveal className={`home-service-grid__item home-service-grid__item--${service.area}`} key={service.id} delay={index * 55}>
                <HomeServiceCard service={service} index={index} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>


      <ChannelsSection home />
      <ReviewsSection />
    </main>
  )
}
