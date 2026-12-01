import { useId, type FormEvent } from "react"
import { ArrowUpRight } from "lucide-react"
import { trackEvent } from "../config/tracking"
import { createWhatsAppLink } from "../content/site"

export type LeadFormField = {
  name: string
  label: string
  type: "text" | "email" | "tel" | "date" | "select" | "textarea"
  required?: boolean
  options?: readonly string[]
  autoComplete?: string
  minLength?: number
  maxLength?: number
}

type WhatsAppLeadFormProps = {
  context: string
  heading: string
  description: string
  openingMessage: string
  submitLabel: string
  fields: LeadFormField[]
}

export function WhatsAppLeadForm({
  context,
  heading,
  description,
  openingMessage,
  submitLabel,
  fields,
}: WhatsAppLeadFormProps) {
  const idPrefix = useId().replace(/:/g, "")
  const headingId = `${idPrefix}-heading`
  const consentId = `${idPrefix}-consent`

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return

    const formData = new FormData(form)
    const details = fields
      .map((field) => {
        const value = String(formData.get(field.name) ?? "").trim()
        return value ? `${field.label}: ${value}` : ""
      })
      .filter(Boolean)
    const message = [openingMessage, "", ...details].join("\n")

    trackEvent("form_whatsapp_redirect", { tipo: context })
    window.location.assign(createWhatsAppLink(message))
  }

  return (
    <section className="contact-form-wrap whatsapp-lead-form" aria-labelledby={headingId}>
      <div className="contact-form-heading">
        <p className="eyebrow">{context}</p>
        <h2 id={headingId}>{heading}</h2>
        <p>{description}</p>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        {fields.map((field) => {
          const fieldId = `${idPrefix}-${field.name}`
          const required = field.required ?? true

          return (
            <div className="form-field" key={field.name}>
              <label htmlFor={fieldId}>{field.label}{required ? "" : " (opcional)"}</label>
              {field.type === "select" ? (
                <select id={fieldId} name={field.name} required={required} defaultValue="">
                  <option value="" disabled>Selecione uma opção</option>
                  {field.options?.map((option) => <option key={option} value={option}>{option}</option>)}
                </select>
              ) : field.type === "textarea" ? (
                <textarea
                  id={fieldId}
                  name={field.name}
                  rows={5}
                  minLength={field.minLength}
                  maxLength={field.maxLength ?? 3000}
                  required={required}
                />
              ) : (
                <input
                  id={fieldId}
                  name={field.name}
                  type={field.type}
                  autoComplete={field.autoComplete}
                  minLength={field.minLength}
                  maxLength={field.maxLength ?? (field.type === "email" ? 254 : 160)}
                  required={required}
                />
              )}
            </div>
          )
        })}

        <label className="consent-checkbox" htmlFor={consentId}>
          <input id={consentId} name="consent" type="checkbox" required />
          <span>Autorizo o uso dos dados preenchidos para preparar esta mensagem e li a <a href="/politica-de-privacidade">Política de Privacidade</a>.</span>
        </label>

        <button className="form-submit" type="submit">
          {submitLabel}<ArrowUpRight aria-hidden="true" />
        </button>
        <p className="form-setup-note">O WhatsApp será aberto com a mensagem preenchida para você revisar e enviar. Este site não envia nem armazena os dados do formulário.</p>
      </form>
    </section>
  )
}
