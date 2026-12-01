import { useEffect, useRef, useState } from "react"
import { ArrowLeft, ArrowRight, X } from "lucide-react"
import { PageIntro } from "../components/PageIntro"
import { Reveal } from "../components/Reveal"
import { PageMeta } from "../lib/seo"
import { siteContent } from "../content/site"

const breadcrumbs = [
  { label: "Início", href: "/" },
  { label: "Portfólio", href: "/portfolio" },
]

export default function PortfolioPage() {
  const portfolio = siteContent.portfolio
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const galleryButtons = useRef<Array<HTMLButtonElement | null>>([])
  const closeButton = useRef<HTMLButtonElement>(null)
  const activeItem = activeIndex === null ? null : portfolio.images[activeIndex]

  useEffect(() => {
    if (activeIndex === null) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    requestAnimationFrame(() => closeButton.current?.focus())

    const moveTo = (nextIndex: number) => {
      const count = portfolio.images.length
      setActiveIndex((nextIndex + count) % count)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null)
      if (event.key === "ArrowRight") moveTo(activeIndex + 1)
      if (event.key === "ArrowLeft") moveTo(activeIndex - 1)

      if (event.key === "Tab") {
        const focusable = Array.from(document.querySelectorAll<HTMLElement>(".lightbox button:not([disabled])"))
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last?.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first?.focus()
        }
      }
    }

    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = previousOverflow
      galleryButtons.current[activeIndex]?.focus()
    }
  }, [activeIndex, portfolio.images.length])

  return (
    <main id="conteudo" className="portfolio-page">
      <PageMeta {...siteContent.seo.portfolio} breadcrumbs={breadcrumbs} />
      <PageIntro
        eyebrow="Portfólio vivo"
        title={portfolio.heading}
        description={portfolio.introduction}
        breadcrumbs={breadcrumbs}
      />

      <section className="section section-sand portfolio-section">
        <div className="page-container">
          <div className="portfolio-grid" aria-label="Registros de encontros, oficinas e experiências">
            {portfolio.images.map((item, index) => (
              <Reveal className={`portfolio-grid__item portfolio-grid__item--${index + 1}`} key={item.image.name} delay={(index % 3) * 70}>
                <button
                  className="portfolio-tile"
                  type="button"
                  ref={(element) => { galleryButtons.current[index] = element }}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Ampliar imagem: ${item.caption}`}
                >
                  <img src={item.image.src} alt={item.image.alt} width={item.image.width} height={item.image.height} loading="lazy" />
                  <span className="portfolio-tile__caption">{item.caption}</span>
                </button>
              </Reveal>
            ))}
          </div>
          <p className="portfolio-note">Os registros coletivos dependem de autorização de imagem antes da publicação.</p>
        </div>
      </section>

      {activeItem && activeIndex !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={`Imagem ampliada: ${activeItem.caption}`} onMouseDown={(event) => {
          if (event.target === event.currentTarget) setActiveIndex(null)
        }}>
          <div className="lightbox__topline">
            <p id="lightbox-caption">{activeItem.caption}</p>
            <button ref={closeButton} type="button" className="lightbox__close" aria-label="Fechar imagem ampliada" onClick={() => setActiveIndex(null)}>
              <X aria-hidden="true" />
            </button>
          </div>
          <div className="lightbox__body">
            <button type="button" className="lightbox__arrow" aria-label="Imagem anterior" onClick={() => setActiveIndex((activeIndex + portfolio.images.length - 1) % portfolio.images.length)}>
              <ArrowLeft aria-hidden="true" />
            </button>
            <figure>
              <img src={activeItem.image.src} alt={activeItem.image.alt} width={activeItem.image.width} height={activeItem.image.height} />
              <figcaption>{activeItem.caption}</figcaption>
            </figure>
            <button type="button" className="lightbox__arrow" aria-label="Próxima imagem" onClick={() => setActiveIndex((activeIndex + 1) % portfolio.images.length)}>
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
          <p className="sr-only">Use as setas do teclado para navegar pelas imagens e Escape para fechar.</p>
        </div>
      )}
    </main>
  )
}
