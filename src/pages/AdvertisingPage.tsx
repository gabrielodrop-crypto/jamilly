import { ActionLink } from "../components/ActionLink"
import { ExperiencePageHero } from "../components/ExperiencePageHero"
import { Reveal } from "../components/Reveal"
import { WhatsAppLeadForm, type LeadFormField } from "../components/WhatsAppLeadForm"
import { PageMeta } from "../lib/seo"
import { createWhatsAppLink, imageLibrary, siteContent } from "../content/site"

const breadcrumbs = [
  { label: "Início", href: "/" },
  { label: "Experiências", href: "/experiencias" },
  { label: "Publicidade e Parcerias", href: "/experiencias/publicidade-e-parcerias" },
]

const partnershipOptions = [
  "Publicidade e campanhas digitais",
  "Produção de conteúdo UGC",
  "Reels, stories e experiências com produtos",
  "Presença em eventos e ativações de marca",
  "Embaixadora de marcas",
  "Projetos especiais e parcerias de longo prazo",
  "Outros",
]

const formFields: LeadFormField[] = [
  { name: "responsavel", label: "Nome do responsável", type: "text", autoComplete: "name", minLength: 2, maxLength: 120 },
  { name: "marca", label: "Nome da marca ou empresa", type: "text", minLength: 2, maxLength: 160 },
  { name: "whatsapp", label: "WhatsApp", type: "tel", autoComplete: "tel", maxLength: 30 },
  { name: "email", label: "E-mail", type: "email", autoComplete: "email", maxLength: 254 },
  { name: "parceria", label: "Tipo de parceria", type: "select", options: partnershipOptions },
  { name: "assunto", label: "Assunto", type: "text", minLength: 2, maxLength: 160 },
  { name: "descricao", label: "Descrição da proposta", type: "textarea", minLength: 10, maxLength: 3000 },
]

export default function AdvertisingPage() {
  return (
    <main id="conteudo">
      <PageMeta {...siteContent.seo.advertising} breadcrumbs={breadcrumbs} />
      <ExperiencePageHero title="Publicidade e Parcerias" image={imageLibrary.advertising} imagePosition="center" />

      <section className="section section-sand experience-request-section">
        <div className="page-container experience-request-section__grid">
          <div className="experience-request-section__copy">
            <Reveal className="experience-request-section__intro">
              <p>Marcas que se conectam. Histórias que geram valor.</p>
              <p>Acredito em uma publicidade que vai além da divulgação. Que cria identificação, desperta desejo e aproxima marcas de pessoas através de uma comunicação autêntica, estratégica e intencional.</p>
              <p>Como comunicadora, empreendedora, mãe e criadora de conteúdo, compartilho experiências reais que transitam entre lifestyle, beleza, bem-estar, maternidade, desenvolvimento pessoal e negócios.</p>
              <p>Meu propósito é construir parcerias com marcas que compartilham dos meus valores, inserindo seus produtos e serviços em narrativas que façam sentido dentro da minha rotina e da vida de quem me acompanha.</p>
            </Reveal>

            <Reveal className="experience-request-section__block" delay={70}>
              <p className="eyebrow">Possibilidades de parceria</p>
              <h2>Possibilidades de parceria</h2>
              <ul className="experience-request-section__list">
                {partnershipOptions.slice(0, -1).map((option) => <li key={option}>{option};</li>)}
              </ul>
              <p>Cada parceria é pensada individualmente, respeitando a identidade da marca, seus objetivos e a mensagem que desejamos transmitir.</p>
            </Reveal>

            <Reveal className="experience-request-section__conversion" delay={100}>
              <p className="eyebrow">Vamos construir algo juntas?</p>
              <h2>Vamos construir algo juntas?</h2>
              <p>Se a sua marca acredita no poder de uma comunicação que conecta, inspira e gera valor, quero conhecer sua proposta.</p>
              <p>Preencha o formulário abaixo e conte um pouco sobre a sua marca e o projeto que deseja desenvolver comigo.</p>
              <p>Vamos transformar essa conexão em uma grande experiência.</p>
              <ActionLink
                label="Falar com a central de atendimento"
                href={createWhatsAppLink("Olá, Jamilly! Tenho uma proposta de Publicidade e Parcerias para apresentar.")}
                event="click_whatsapp"
                eventProperties={{ origem: "pagina_publicidade" }}
                variant="outline"
              />
            </Reveal>
          </div>

          <Reveal delay={120}>
            <WhatsAppLeadForm
              context="Publicidade e Parcerias"
              heading="Conte sobre a sua marca."
              description="Preencha os campos para organizar sua proposta em uma mensagem para a central."
              openingMessage="Olá, Jamilly! Tenho interesse em desenvolver uma parceria com a minha marca."
              submitLabel="Enviar proposta pelo WhatsApp"
              fields={formFields}
            />
          </Reveal>
        </div>
      </section>
    </main>
  )
}
