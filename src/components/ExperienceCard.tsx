import type { ReactNode } from "react"
import { Link } from "react-router-dom"
import { ArrowUpRight } from "lucide-react"
import { siteContent } from "../content/site"
import { trackEvent } from "../config/tracking"

type Experience = (typeof siteContent.offers)[number]

type ExperienceCardProps = {
  experience: Experience
  image?: Experience["image"]
  size?: "large" | "medium" | "compact"
  index?: number
}

type ExperienceLinkProps = {
  destination: string
  className?: string
  ariaLabel?: string
  onClick: () => void
  children: ReactNode
}

function ExperienceLink({ destination, className, ariaLabel, onClick, children }: ExperienceLinkProps) {
  if (/^https?:\/\//i.test(destination)) {
    return (
      <a className={className} href={destination} target="_blank" rel="noreferrer noopener" aria-label={ariaLabel} onClick={onClick}>
        {children}
      </a>
    )
  }

  return <Link className={className} to={destination} aria-label={ariaLabel} onClick={onClick}>{children}</Link>
}

export function ExperienceCard({ experience, image = experience.image, size = "medium", index = 0 }: ExperienceCardProps) {
  const destination = experience.id === "energy-flow" ? experience.cta.href : experience.route
  const isExternal = /^https?:\/\//i.test(destination)
  const trackingEvent = isExternal ? experience.cta.event : "click_experience_detail"
  const handleClick = () => trackEvent(trackingEvent, { origem: "card_experiencia", experiencia: experience.id })
  const actionLabel = experience.id === "advertising" || experience.id === "talks" ? "Solicitar proposta" : "Conhecer experiência"

  return (
    <article className={`experience-card experience-card--${size}`}>
      <ExperienceLink
        className="experience-card__image-link"
        destination={destination}
        ariaLabel={`Conheça ${experience.title}`}
        onClick={handleClick}
      >
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading={index < 2 ? "eager" : "lazy"}
          decoding="async"
        />
        <span className="experience-card__image-arrow" aria-hidden="true"><ArrowUpRight /></span>
      </ExperienceLink>
      <div className="experience-card__copy">
        <p className="eyebrow">{experience.eyebrow}</p>
        <h3>
          <ExperienceLink destination={destination} onClick={handleClick}>
            {experience.title}
          </ExperienceLink>
        </h3>
        <p>{experience.summary}</p>
        <ExperienceLink className="text-link" destination={destination} onClick={handleClick}>
          {actionLabel} <ArrowUpRight aria-hidden="true" />
        </ExperienceLink>
      </div>
    </article>
  )
}
