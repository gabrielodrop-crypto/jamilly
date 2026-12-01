import { Breadcrumbs } from "./Breadcrumbs"
import { Reveal } from "./Reveal"
import type { ImageAsset } from "../content/site"
import type { BreadcrumbItem } from "../lib/seo"

type PageIntroProps = {
  eyebrow: string
  title: string
  description: string
  image?: ImageAsset
  imagePosition?: string
  breadcrumbs: BreadcrumbItem[]
}

export function PageIntro({ eyebrow, title, description, image, imagePosition, breadcrumbs }: PageIntroProps) {
  return (
    <section className={`page-intro ${image ? "page-intro--image" : "page-intro--text"}`}>
      <div className="page-container">
        <Breadcrumbs items={breadcrumbs} />
        <div className="page-intro__grid">
          <Reveal className="page-intro__copy">
            <p className="eyebrow eyebrow--light">{eyebrow}</p>
            <h1>{title}</h1>
            <p className="page-intro__description">{description}</p>
          </Reveal>
          {image && (
            <Reveal className="page-intro__visual" delay={100}>
              <figure className="page-intro__photo">
                <img
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  loading="eager"
                  fetchPriority="high"
                  style={{ objectPosition: imagePosition }}
                />
              </figure>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
