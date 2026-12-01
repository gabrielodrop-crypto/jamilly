import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"
import { ChannelCard } from "./ChannelCard"
import { Reveal } from "./Reveal"
import { siteContent } from "../content/site"

type ChannelsSectionProps = {
  home?: boolean
}

export function ChannelsSection({ home = false }: ChannelsSectionProps) {
  const headingId = home ? "home-channels-heading" : "channels-list-heading"

  return (
    <section
      className="section section-sand channels-showcase"
      id={home ? "canais-home" : undefined}
      aria-labelledby={headingId}
    >
      <div className="page-container">
        <header className="channels-showcase__header">
          <div>
            <p className="eyebrow">{home ? "Canais" : "Presença digital"}</p>
            <h2 id={headingId}>{home ? "A conversa continua por aqui." : "Encontre o canal certo para cada conversa."}</h2>
            <p>
              {home
                ? "Acompanhe conteúdos, projetos e novidades nos canais oficiais."
                : "Acesse os três canais oficiais: Comunidade Empower, Spotify e YouTube."}
            </p>
          </div>
          {home && (
            <Link className="text-link channels-showcase__more" to="/canais">
              Ver todos os canais <ArrowUpRight aria-hidden="true" />
            </Link>
          )}
        </header>

        <ul className="channel-cards-grid" aria-label="Canais oficiais">
          {siteContent.channels.map((channel, index) => (
            <li key={channel.id}>
              <Reveal className="channel-cards-grid__reveal" delay={index * 35}>
                <ChannelCard channel={channel} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
