import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"
import { PageMeta } from "../lib/seo"

export function NotFoundPage() {
  return (
    <main id="conteudo" className="not-found-page section-wine">
      <PageMeta
        title="Página não encontrada | Jamilly Pacheco"
        description="O endereço acessado não corresponde a uma página disponível neste site."
        path="/404"
      />
      <div className="page-container not-found-page__inner">
        <p className="eyebrow eyebrow--light">Endereço não localizado</p>
        <h1>Este caminho não está aqui.</h1>
        <p>O endereço pode ter mudado ou não estar disponível. Você pode voltar ao início e seguir por outro caminho.</p>
        <Link className="action-link action-link--light" to="/">
          <ArrowLeft aria-hidden="true" />
          <span>Voltar para a página inicial</span>
          <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>
    </main>
  )
}

export default NotFoundPage
