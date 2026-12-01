import { ArrowUpRight } from "lucide-react"
import { ActionLink } from "./ActionLink"
import type { ImageAsset } from "../content/site"

export type HomeService = {
  id: string
  area: "energy" | "immersion" | "workshop" | "advertising" | "talks"
  size: "large" | "medium" | "compact"
  eyebrow: string
  title: string
  summary: string
  image?: ImageAsset
  imagePosition?: string
  placeholderLabel?: string
  href: string
  fallback?: string
  actionLabel: string
  event: string
}

type HomeServiceCardProps = {
  service: HomeService
  index: number
}

export function HomeServiceCard({ service, index }: HomeServiceCardProps) {
  const eventProperties = { origem: "home_servicos", servico: service.id }

  return (
    <article className={`home-service-card home-service-card--${service.size} home-service-card--${service.area}`}>
      <ActionLink
        label={`Conheça ${service.title}`}
        href={service.href}
        fallback={service.fallback}
        event={service.event}
        eventProperties={eventProperties}
        variant="outline"
        className="home-service-card__visual-link"
        showArrow={false}
      >
        <>
          {service.image ? (
            <img
              src={service.image.src}
              alt=""
              aria-hidden="true"
              width={service.image.width}
              height={service.image.height}
              loading={index < 2 ? "eager" : "lazy"}
              decoding="async"
              style={service.imagePosition ? { objectPosition: service.imagePosition } : undefined}
            />
          ) : (
            <span className={`home-service-card__placeholder home-service-card__placeholder--${service.area}`} aria-hidden="true">
              <span>{service.placeholderLabel}</span>
            </span>
          )}
          <span className="home-service-card__image-arrow" aria-hidden="true"><ArrowUpRight /></span>
          <span className="sr-only">{`Conheça ${service.title}`}</span>
        </>
      </ActionLink>

      <div className="home-service-card__copy">
        <p className="eyebrow">{service.eyebrow}</p>
        <h3>{service.title}</h3>
        <p className="home-service-card__summary">{service.summary}</p>
        <ActionLink
          label={service.actionLabel}
          href={service.href}
          fallback={service.fallback}
          event={service.event}
          eventProperties={eventProperties}
          variant="outline"
          className="home-service-card__cta"
        />
      </div>
    </article>
  )
}
