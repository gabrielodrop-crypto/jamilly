import { ChannelsSection } from "../components/ChannelsSection"
import { PageIntro } from "../components/PageIntro"
import { PageMeta } from "../lib/seo"
import { imageLibrary, siteContent } from "../content/site"

const breadcrumbs = [
  { label: "Início", href: "/" },
  { label: "Canais", href: "/canais" },
]

export default function ChannelsPage() {
  return (
    <main id="conteudo">
      <PageMeta {...siteContent.seo.channels} breadcrumbs={breadcrumbs} />
      <PageIntro
        eyebrow="Canais oficiais"
        title="Onde a conversa continua."
        description="Acesse a Comunidade Empower, acompanhe os conteúdos no Spotify e encontre o canal oficial de Jamilly Pacheco no YouTube."
        image={imageLibrary.portraitWindow}
        imagePosition="center 28%"
        breadcrumbs={breadcrumbs}
      />

      <ChannelsSection />
    </main>
  )
}
