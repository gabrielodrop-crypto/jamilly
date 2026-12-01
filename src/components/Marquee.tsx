export function Marquee({ items }: { items: readonly string[] }) {
  const content = items.map((item) => `${item} ·`).join("  ")

  return (
    <div className="marquee" aria-label={items.join(", ")}>
      <div className="marquee__track" aria-hidden="true">
        <span>{content}</span>
        <span>{content}</span>
      </div>
    </div>
  )
}
