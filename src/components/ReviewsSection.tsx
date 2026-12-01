import { useEffect, useRef, type PointerEvent } from "react"
import { Quote, Star } from "lucide-react"
import { customerReviews, type CustomerReview } from "../content/reviews"

const MARQUEE_SPEED = 18

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toLocaleUpperCase("pt-BR")
}

function ReviewCard({ review }: { review: CustomerReview }) {
  return (
    <article className="review-card" role="listitem">
      <div className="review-card__topline">
        <Quote className="review-card__quote" aria-hidden="true" />
        <div className="review-card__stars" role="img" aria-label={`Avaliação: ${review.rating} de 5 estrelas`}>
          {Array.from({ length: 5 }, (_, index) => (
            <Star
              key={index}
              className={index < review.rating ? "review-card__star is-active" : "review-card__star"}
              aria-hidden="true"
            />
          ))}
        </div>
      </div>
      <p className="review-card__text">{review.text}</p>
      <footer className="review-card__author">
        <span className="review-card__avatar" aria-hidden="true">
          {review.photoUrl ? (
            <img src={review.photoUrl} alt="" width="40" height="40" loading="lazy" />
          ) : (
            getInitials(review.name)
          )}
        </span>
        <span className="review-card__author-copy">
          <strong>{review.name}</strong>
          {review.date && <time>{review.date}</time>}
        </span>
        {review.source && <span className="review-card__source">{review.source}</span>}
      </footer>
    </article>
  )
}

function repeatReviews(reviews: CustomerReview[], minimumCount = 5) {
  if (reviews.length === 0) return []
  const count = Math.max(minimumCount, reviews.length)
  return Array.from({ length: count }, (_, index) => reviews[index % reviews.length])
}

function ReviewsMarquee({ reviews }: { reviews: CustomerReview[] }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const groupRef = useRef<HTMLDivElement>(null)
  const offsetRef = useRef(0)
  const cycleWidthRef = useRef(0)
  const hoverPausedRef = useRef(false)
  const reducedMotionRef = useRef(false)
  const dragRef = useRef<{ pointerId: number; startX: number; startOffset: number } | null>(null)
  const carouselItems = repeatReviews(reviews)

  useEffect(() => {
    const track = trackRef.current
    const group = groupRef.current
    if (!track || !group || carouselItems.length === 0) return

    let animationFrame = 0
    let lastTimestamp = 0

    const setOffset = (nextOffset: number) => {
      const cycleWidth = cycleWidthRef.current
      if (cycleWidth <= 0) return
      const normalizedOffset = ((nextOffset % cycleWidth) + cycleWidth) % cycleWidth
      offsetRef.current = normalizedOffset
      track.style.transform = `translate3d(${-normalizedOffset}px, 0, 0)`
    }

    const measureCycle = () => {
      const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0
      const cycleWidth = group.getBoundingClientRect().width + gap
      if (cycleWidth <= 0) return
      cycleWidthRef.current = cycleWidth
      setOffset(offsetRef.current)
    }

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)")
    const updateMotionPreference = (event: MediaQueryListEvent) => {
      reducedMotionRef.current = event.matches
    }
    reducedMotionRef.current = motionPreference.matches
    motionPreference.addEventListener("change", updateMotionPreference)

    const resizeObserver = new ResizeObserver(measureCycle)
    resizeObserver.observe(group)
    measureCycle()

    const animate = (timestamp: number) => {
      if (
        lastTimestamp > 0 &&
        !reducedMotionRef.current &&
        !hoverPausedRef.current &&
        !dragRef.current &&
        cycleWidthRef.current > 0
      ) {
        setOffset(offsetRef.current + ((timestamp - lastTimestamp) * MARQUEE_SPEED) / 1000)
      }
      lastTimestamp = timestamp
      animationFrame = window.requestAnimationFrame(animate)
    }

    animationFrame = window.requestAnimationFrame(animate)

    return () => {
      window.cancelAnimationFrame(animationFrame)
      resizeObserver.disconnect()
      motionPreference.removeEventListener("change", updateMotionPreference)
    }
  }, [carouselItems.length])

  const handlePointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") hoverPausedRef.current = true
  }

  const handlePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") hoverPausedRef.current = false
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" || cycleWidthRef.current <= 0) return
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startOffset: offsetRef.current,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId || cycleWidthRef.current <= 0) return
    const nextOffset = drag.startOffset - (event.clientX - drag.startX)
    const cycleWidth = cycleWidthRef.current
    const normalizedOffset = ((nextOffset % cycleWidth) + cycleWidth) % cycleWidth
    offsetRef.current = normalizedOffset
    if (trackRef.current) trackRef.current.style.transform = `translate3d(${-normalizedOffset}px, 0, 0)`
  }

  const handlePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    if (dragRef.current?.pointerId === event.pointerId) dragRef.current = null
  }

  return (
    <div className="reviews-marquee" role="region" aria-label="Avaliações de clientes" aria-roledescription="carrossel">
      <div
        className="reviews-marquee__viewport"
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onLostPointerCapture={handlePointerEnd}
      >
        <div className="reviews-marquee__track" ref={trackRef}>
          {[false, true].map((isDuplicate, groupIndex) => (
            <div
              className="reviews-marquee__group"
              key={isDuplicate ? "duplicate" : "primary"}
              ref={groupIndex === 0 ? groupRef : undefined}
              role="list"
              aria-label={isDuplicate ? undefined : "Depoimentos de clientes"}
              aria-hidden={isDuplicate}
            >
              {carouselItems.map((review, itemIndex) => <ReviewCard key={`${groupIndex}-${itemIndex}-${review.id}`} review={review} />)}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function ReviewsSection() {
  return (
    <section className="home-reviews section section-champagne" aria-labelledby="home-reviews-title">
      <div className="page-container home-reviews__heading">
        <p className="eyebrow">Avaliações</p>
        <h2 id="home-reviews-title">Avaliações e depoimentos<span className="heading-period">.</span></h2>
        <p className="home-reviews__subtitle">Espaço destinado a relatos reais, compartilhados com autorização.</p>
      </div>
      {customerReviews.length > 0 ? (
        <ReviewsMarquee reviews={customerReviews} />
      ) : (
        <div className="reviews-empty-state page-container">
          <p>As avaliações reais ainda não foram cadastradas.</p>
        </div>
      )}
    </section>
  )
}
