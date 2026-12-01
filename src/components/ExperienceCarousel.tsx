import { useEffect, useRef, useState, type PointerEvent } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import type { ImageAsset } from "../content/site"

type ExperienceCarouselProps = {
  images: ImageAsset[]
  label: string
  intervalMs?: number
}

export function ExperienceCarousel({ images, label, intervalMs = 5000 }: ExperienceCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [announcement, setAnnouncement] = useState("")
  const touchStartX = useRef<number | null>(null)

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    const syncPreference = () => setReducedMotion(preference.matches)
    syncPreference()
    preference.addEventListener("change", syncPreference)
    return () => preference.removeEventListener("change", syncPreference)
  }, [])

  useEffect(() => {
    if (images.length < 2 || isPaused || reducedMotion) return

    const timer = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % images.length)
    }, intervalMs)

    return () => window.clearTimeout(timer)
  }, [activeIndex, images.length, intervalMs, isPaused, reducedMotion])

  if (images.length === 0) return null

  const changeSlide = (direction: -1 | 1) => {
    setActiveIndex((current) => (current + direction + images.length) % images.length)
    setAnnouncement(`${label}: imagem ${(activeIndex + direction + images.length) % images.length + 1} de ${images.length}.`)
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "touch") return
    setIsPaused(true)
    touchStartX.current = event.clientX
    try {
      event.currentTarget.setPointerCapture(event.pointerId)
    } catch {
      touchStartX.current = event.clientX
    }
  }

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const startX = touchStartX.current
    touchStartX.current = null
    if (startX === null) {
      setIsPaused(false)
      return
    }

    const distance = event.clientX - startX
    if (Math.abs(distance) >= 45) changeSlide(distance < 0 ? 1 : -1)
    setIsPaused(false)
  }

  const handlePointerCancel = () => {
    touchStartX.current = null
    setIsPaused(false)
  }

  const image = images[activeIndex]

  return (
    <section
      className="experience-carousel"
      role="region"
      aria-label={`Carrossel de imagens: ${label}`}
      aria-roledescription="carrossel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsPaused(false)
      }}
    >
      <div
        className="experience-carousel__viewport"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onLostPointerCapture={handlePointerCancel}
      >
        <figure className="experience-carousel__frame">
          <img
            key={image.src}
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading={activeIndex === 0 ? "eager" : "lazy"}
            fetchPriority={activeIndex === 0 ? "high" : "auto"}
            decoding="async"
          />
        </figure>
      </div>
      <div className="experience-carousel__toolbar">
        <button
          className="experience-carousel__control"
          type="button"
          aria-label="Imagem anterior"
          onClick={() => changeSlide(-1)}
        >
          <ChevronLeft aria-hidden="true" />
        </button>
        <div className="experience-carousel__status" aria-hidden="true">
          <span>{String(activeIndex + 1).padStart(2, "0")}</span>
          <span className="experience-carousel__status-line" />
          <span>{String(images.length).padStart(2, "0")}</span>
        </div>
        <button
          className="experience-carousel__control"
          type="button"
          aria-label="Próxima imagem"
          onClick={() => changeSlide(1)}
        >
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
      <span className="sr-only" aria-live="polite" aria-atomic="true">{announcement}</span>
    </section>
  )
}
