import type { ReactNode } from "react"
import type { ImageAsset } from "../content/site"

type ExperiencePageHeroProps = {
  title: string
  image?: ImageAsset
  imagePosition?: string
  children?: ReactNode
}

export function ExperiencePageHero({ title, image, imagePosition, children }: ExperiencePageHeroProps) {
  return (
    <section className={`experience-page-hero${children ? " experience-page-hero--gallery" : ""}`} aria-labelledby="experience-page-title">
      <h1 id="experience-page-title" className="sr-only">{title}</h1>
      {image ? (
        <figure className="experience-page-hero__image">
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            style={{ objectPosition: imagePosition }}
          />
        </figure>
      ) : children}
    </section>
  )
}
