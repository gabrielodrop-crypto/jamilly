import { useEffect } from "react"
import { imageLibrary, siteContent } from "../content/site"

type BreadcrumbItem = { label: string; href: string }

type PageMetaProps = {
  title: string
  description: string
  path: string
  image?: string
  imageAlt?: string
  breadcrumbs?: BreadcrumbItem[]
}

function getSiteOrigin() {
  const configuredDomain = siteContent.domain.replace(/\/$/, "")
  if (configuredDomain) return configuredDomain
  if (typeof window !== "undefined") return window.location.origin
  return "https://dominio-a-confirmar.example"
}

export function PageMeta({
  title,
  description,
  path,
  image = imageLibrary.hero.src,
  imageAlt,
  breadcrumbs,
}: PageMetaProps) {
  const resolvedImageAlt = imageAlt ?? Object.values(imageLibrary).find((asset) => asset.src === image)?.alt ?? imageLibrary.hero.alt
  const origin = getSiteOrigin()
  const canonical = new URL(path, `${origin}/`).toString()
  const personId = `${origin}/#jamilly-pacheco`
  const organizationId = `${origin}/#empower-company`
  const confirmedProfiles = siteContent.channels
    .filter((channel) => channel.href.startsWith("https://") && channel.id.startsWith("instagram-"))
    .map((channel) => channel.href)

  const structuredData: Array<Record<string, unknown>> = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": personId,
      name: siteContent.brand.name,
      jobTitle: "Comunicadora e empreendedora",
      worksFor: { "@id": organizationId },
      ...(confirmedProfiles.length ? { sameAs: confirmedProfiles } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": organizationId,
      name: siteContent.brand.company,
      founder: { "@id": personId },
      url: `${origin}/empower-company`,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: siteContent.brand.name,
      url: `${origin}/`,
      publisher: { "@id": organizationId },
      inLanguage: "pt-BR",
    },
  ]

  if (breadcrumbs?.length) {
    structuredData.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.label,
        item: new URL(item.href, `${origin}/`).toString(),
      })),
    })
  }

  const imageUrl = new URL(image, `${origin}/`).toString()
  const structuredDataJson = JSON.stringify(structuredData)

  useEffect(() => {
    document.title = title

    const metaEntries: Array<{ attribute: "name" | "property"; key: string; content: string }> = [
      { attribute: "name", key: "description", content: description },
      { attribute: "property", key: "og:type", content: "website" },
      { attribute: "property", key: "og:locale", content: "pt_BR" },
      { attribute: "property", key: "og:site_name", content: siteContent.brand.name },
      { attribute: "property", key: "og:title", content: title },
      { attribute: "property", key: "og:description", content: description },
      { attribute: "property", key: "og:url", content: canonical },
      { attribute: "property", key: "og:image", content: imageUrl },
      { attribute: "property", key: "og:image:alt", content: resolvedImageAlt },
      { attribute: "name", key: "twitter:card", content: "summary_large_image" },
      { attribute: "name", key: "twitter:title", content: title },
      { attribute: "name", key: "twitter:description", content: description },
      { attribute: "name", key: "twitter:image", content: imageUrl },
    ]

    for (const entry of metaEntries) {
      const selector = `meta[${entry.attribute}="${entry.key}"]`
      let meta = document.head.querySelector<HTMLMetaElement>(selector)
      if (!meta) {
        meta = document.createElement("meta")
        meta.setAttribute(entry.attribute, entry.key)
        document.head.appendChild(meta)
      }
      meta.content = entry.content
    }

    let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonicalLink) {
      canonicalLink = document.createElement("link")
      canonicalLink.rel = "canonical"
      document.head.appendChild(canonicalLink)
    }
    canonicalLink.href = canonical

    let structuredDataScript = document.head.querySelector<HTMLScriptElement>('script[data-page-seo="structured-data"]')
    if (!structuredDataScript) {
      structuredDataScript = document.createElement("script")
      structuredDataScript.type = "application/ld+json"
      structuredDataScript.dataset.pageSeo = "structured-data"
      document.head.appendChild(structuredDataScript)
    }
    structuredDataScript.textContent = structuredDataJson
  }, [canonical, description, imageUrl, resolvedImageAlt, structuredDataJson, title])

  return null
}

export type { BreadcrumbItem }
