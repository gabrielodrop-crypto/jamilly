import { ArrowUpRight } from "lucide-react"
import { trackEvent } from "../config/tracking"
import { siteContent } from "../content/site"

type Channel = (typeof siteContent.channels)[number]

const channelActionLabels = {
  "comunidade-empower": "Entrar na Comunidade Empower",
  spotify: "Ouvir no Spotify",
  youtube: "Acessar o canal no YouTube",
} satisfies Record<Channel["id"], string>

export function ChannelCard({ channel }: { channel: Channel }) {
  const handleClick = () => trackEvent("click_canal", { canal: channel.id, nome: channel.name })
  const actionLabel = channelActionLabels[channel.id]

  return (
    <article className="channel-card" data-channel={channel.id}>
      <a
        className="channel-card__art"
        href={channel.href}
        target="_blank"
        rel="noreferrer noopener"
        aria-label={`Abrir ${channel.name}`}
        onClick={handleClick}
      >
        <img
          src={channel.image.src}
          alt={channel.image.alt}
          width={channel.image.width}
          height={channel.image.height}
          loading="lazy"
          decoding="async"
        />
      </a>

      <div className="channel-card__body">
        <h3>{channel.name}</h3>
        <p>{channel.context}</p>
        <a
          className="channel-card__action"
          href={channel.href}
          target="_blank"
          rel="noreferrer noopener"
          onClick={handleClick}
        >
          <span>{actionLabel}</span>
          <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </article>
  )
}
