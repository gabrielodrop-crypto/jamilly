import type { MouseEvent, ReactNode } from "react"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"
import { buttonVariants } from "../../components/ui/button"
import { trackEvent } from "../config/tracking"

type ActionLinkProps = {
  label: string
  href: string
  fallback?: string
  event?: string
  eventProperties?: Record<string, unknown>
  variant?: "primary" | "outline" | "light"
  className?: string
  showArrow?: boolean
  children?: ReactNode
}

function combineClasses(...classes: Array<string | undefined>) {
  return classes.filter(Boolean).join(" ")
}

export function ActionLink({
  label,
  href,
  fallback,
  event,
  eventProperties,
  variant = "primary",
  className,
  showArrow = true,
  children,
}: ActionLinkProps) {
  const destination = href.trim() || fallback?.trim() || ""
  const buttonClass = combineClasses(
    buttonVariants({ variant: variant === "outline" ? "outline" : variant === "light" ? "secondary" : "default", size: "lg" }),
    "action-link",
    `action-link--${variant}`,
    className,
  )
  const handleClick = (_event: MouseEvent<HTMLAnchorElement>) => {
    if (event) trackEvent(event, eventProperties)
  }
  const content = (
    <>
      <span>{children ?? label}</span>
      {showArrow && (destination.startsWith("http") ? <ArrowUpRight aria-hidden="true" /> : <ArrowRight aria-hidden="true" />)}
    </>
  )

  if (!destination) {
    return (
      <span className={combineClasses(buttonClass, "action-link--disabled")} aria-disabled="true" title="Este endereço ainda será confirmado.">
        <span>{children ?? label}</span>
      </span>
    )
  }

  if (/^https?:\/\//i.test(destination)) {
    return (
      <a className={buttonClass} href={destination} target="_blank" rel="noreferrer noopener" onClick={handleClick}>
        {content}
      </a>
    )
  }

  return (
    <Link className={buttonClass} to={destination} onClick={handleClick}>
      {content}
    </Link>
  )
}
