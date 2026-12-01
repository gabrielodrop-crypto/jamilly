import { useEffect, useState, type FormEvent } from "react"
import { ArrowUpRight } from "lucide-react"
import { Link, useSearchParams } from "react-router-dom"
import { ActionLink } from "../components/ActionLink"
import { PageIntro } from "../components/PageIntro"
import { Reveal } from "../components/Reveal"
import { PageMeta } from "../lib/seo"
import { trackEvent } from "../config/tracking"
import { imageLibrary, siteContent } from "../content/site"

const breadcrumbs = [
  { label: "Início", href: "/" },
  { label: "Contato", href: "/contato" },
]

export default function ContactPage() {
  const [searchParams] = useSearchParams()
  const requestedSubject = searchParams.get("assunto") ?? ""
  const initialSubject = siteContent.contact.subjects.some((subject) => subject.value === requestedSubject) ? requestedSubject : "parceria"
  const [subject, setSubject] = useState(initialSubject)
  const [status, setStatus] = useState<{ type: "success" | "notice" | "error"; message: string } | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const nextSubject = siteContent.contact.subjects.some((item) => item.value === requestedSubject) ? requestedSubject : "parceria"
    setSubject(nextSubject)
    setStatus(null)
  }, [requestedSubject])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return

    const formData = new FormData(form)
    const formValues = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      subject: String(formData.get("subject") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
      consent: formData.get("consent") === "on",
    }

    trackEvent("form_submit_contato", { assunto: formValues.subject })

    const endpoint = siteContent.contact.formEndpoint.trim()
    if (!endpoint) {
      setStatus({ type: "notice", message: "O formulário foi validado, mas ainda não encaminha mensagens. Configure o destino de envio da central antes de receber contatos." })
      return
    }

    setIsSubmitting(true)
    setStatus(null)
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formValues),
      })
      if (!response.ok) throw new Error("Não foi possível enviar a mensagem.")
      setStatus({ type: "success", message: "Mensagem enviada. A central retornará pelo canal oficial." })
      form.reset()
      setSubject("parceria")
    } catch {
      setStatus({ type: "error", message: "Não foi possível enviar agora. Tente novamente mais tarde ou use o canal oficial da central." })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main id="conteudo">
      <PageMeta {...siteContent.seo.contact} breadcrumbs={breadcrumbs} />
      <PageIntro
        eyebrow="Contato profissional"
        title={siteContent.contact.heading}
        description={siteContent.contact.introduction}
        image={imageLibrary.hero}
        imagePosition="center 25%"
        breadcrumbs={breadcrumbs}
      />

      <section className="section section-sand contact-section">
        <div className="page-container contact-section__grid">
          <Reveal className="contact-section__aside">
            <p className="eyebrow">Central de atendimento</p>
            <h2>Parcerias, eventos e outras conversas.</h2>
            <p>Este canal é profissional. Nenhum telefone pessoal é exibido no site.</p>
            <ActionLink
              label={siteContent.contact.whatsapp.label}
              href={siteContent.contact.whatsapp.href}
              fallback={siteContent.contact.whatsapp.fallback}
              event={siteContent.contact.whatsapp.event}
              eventProperties={{ origem: "pagina_contato" }}
              variant="primary"
            />
            <p className="action-note">{siteContent.contact.whatsapp.note}</p>
            <Link className="text-link" to="/canais">Ver todos os canais <ArrowUpRight aria-hidden="true" /></Link>
          </Reveal>

          <Reveal className="contact-form-wrap" delay={100}>
            <div className="contact-form-heading">
              <p className="eyebrow">Escreva para a central</p>
              <h2>Conte o motivo do contato.</h2>
            </div>
            <form id="formulario" className="contact-form" onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="contact-name">Nome</label>
                <input id="contact-name" name="name" type="text" autoComplete="name" minLength={2} maxLength={120} required />
              </div>
              <div className="form-field">
                <label htmlFor="contact-email">E-mail</label>
                <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required />
              </div>
              <div className="form-field">
                <label htmlFor="contact-subject">Assunto</label>
                <select id="contact-subject" name="subject" value={subject} onChange={(event) => setSubject(event.target.value)} required>
                  {siteContent.contact.subjects.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="contact-message">Mensagem</label>
                <textarea id="contact-message" name="message" rows={5} minLength={10} maxLength={4000} required />
                <span className="field-hint">Não inclua dados sensíveis ou informações de terceiros.</span>
              </div>
              <label className="consent-checkbox" htmlFor="contact-consent">
                <input id="contact-consent" name="consent" type="checkbox" required />
                <span>Concordo com o tratamento dos dados enviados para responder a esta mensagem. Li a <a href="/politica-de-privacidade">Política de Privacidade</a>.</span>
              </label>
              <button className="form-submit" type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Enviando…" : "Enviar mensagem"}<ArrowUpRight aria-hidden="true" />
              </button>
              {status && <p className={`form-status form-status--${status.type}`} role="status" aria-live="polite">{status.message}</p>}
              <p className="form-setup-note">{siteContent.contact.formNote}</p>
            </form>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
