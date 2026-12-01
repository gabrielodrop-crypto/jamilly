import { ActionLink } from "../components/ActionLink"
import { ExperiencePageHero } from "../components/ExperiencePageHero"
import { Reveal } from "../components/Reveal"
import { WhatsAppLeadForm, type LeadFormField } from "../components/WhatsAppLeadForm"
import { PageMeta } from "../lib/seo"
import { createWhatsAppLink, imageLibrary, siteContent } from "../content/site"

const breadcrumbs = [
  { label: "Início", href: "/" },
  { label: "Experiências", href: "/experiencias" },
  { label: "Palestras", href: "/experiencias/palestras" },
]

const talkTopics = [
  {
    title: "Como transformar recursos em renda",
    description: "Empreendedorismo, criatividade e identificação de oportunidades a partir das habilidades e dos recursos que já possuímos.",
  },
  {
    title: "O poder de se posicionar",
    description: "Comunicação, identidade, autoridade e construção de valor na vida pessoal e profissional.",
  },
  {
    title: "Mulheres que constroem",
    description: "Empoderamento feminino, autoconhecimento, protagonismo e fortalecimento da mulher em seus diferentes espaços de atuação.",
  },
]

const formFields: LeadFormField[] = [
  { name: "responsavel", label: "Nome do responsável", type: "text", autoComplete: "name", minLength: 2, maxLength: 120 },
  { name: "empresa", label: "Empresa ou instituição", type: "text", minLength: 2, maxLength: 160 },
  { name: "whatsapp", label: "WhatsApp", type: "tel", autoComplete: "tel", maxLength: 30 },
  { name: "email", label: "E-mail", type: "email", autoComplete: "email", maxLength: 254 },
  { name: "evento", label: "Nome ou tipo do evento", type: "text", minLength: 2, maxLength: 160 },
  { name: "cidade", label: "Cidade do evento", type: "text", minLength: 2, maxLength: 120 },
  { name: "data", label: "Data prevista", type: "date", required: false },
  { name: "tematica", label: "Temática de interesse", type: "select", options: [...talkTopics.map((topic) => topic.title), "Proposta personalizada"] },
  { name: "assunto", label: "Assunto", type: "text", minLength: 2, maxLength: 160 },
  { name: "descricao", label: "Descrição do evento e objetivos", type: "textarea", minLength: 10, maxLength: 3000 },
]

export default function TalksPage() {
  return (
    <main id="conteudo" className="talks-experience-page">
      <PageMeta {...siteContent.seo.talks} breadcrumbs={breadcrumbs} />
      <ExperiencePageHero title="Palestras e experiências corporativas" image={imageLibrary.talks} imagePosition="center" />

      <section className="section section-sand experience-request-section">
        <div className="page-container experience-request-section__grid">
          <div className="experience-request-section__copy">
            <Reveal className="experience-request-section__intro">
              <p>Comunicação que inspira. Conhecimento que movimenta. Estratégia que transforma.</p>
              <p>Acredito no poder da comunicação para despertar novas perspectivas, fortalecer pessoas e construir possibilidades.</p>
              <p>Minha trajetória como comunicadora, empreendedora, estrategista e fundadora da Empower Company me permite conectar diferentes áreas do conhecimento: comportamento humano, desenvolvimento pessoal, posicionamento, empreendedorismo e negócios.</p>
              <p>Levo aos palcos reflexões, experiências reais e conhecimentos aplicáveis, com o propósito de provocar movimentos que ultrapassem o momento do encontro.</p>
            </Reveal>

            <Reveal className="experience-request-section__block" delay={70}>
              <p className="eyebrow">Temáticas</p>
              <h2>Temáticas</h2>
              <div className="talk-topics">
                {talkTopics.map((topic, index) => (
                  <article className="talk-topics__item" key={topic.title}>
                    <span aria-hidden="true">0{index + 1}</span>
                    <div>
                      <h3>{topic.title}</h3>
                      <p>{topic.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>

            <Reveal className="experience-request-section__block" delay={90}>
              <p className="eyebrow">Cada público tem uma realidade. Cada evento, um propósito.</p>
              <h2>Cada público tem uma realidade. Cada evento, um propósito.</h2>
              <p>As palestras podem ser adaptadas às necessidades da sua empresa, instituição ou evento, considerando o perfil dos participantes, o contexto e os objetivos que desejamos alcançar.</p>
              <p>Convenções, encontros corporativos, eventos femininos, ações institucionais, conferências e experiências de desenvolvimento humano.</p>
            </Reveal>

            <Reveal className="experience-request-section__conversion" delay={110}>
              <p className="eyebrow">Vamos construir uma experiência para o seu público?</p>
              <h2>Vamos construir uma experiência para o seu público?</h2>
              <p>Conte-me sobre seu evento, as necessidades do seu público e o impacto que deseja gerar.</p>
              <p>A partir dessas informações, podemos construir uma proposta personalizada para a ocasião.</p>
              <ActionLink
                label="Falar com a central de atendimento"
                href={createWhatsAppLink("Olá, Jamilly! Gostaria de conversar sobre a contratação de uma palestra para o meu evento.")}
                event="click_whatsapp"
                eventProperties={{ origem: "pagina_palestras" }}
                variant="outline"
              />
            </Reveal>
          </div>

          <Reveal delay={120}>
            <WhatsAppLeadForm
              context="Palestras e Experiências Corporativas"
              heading="Conte sobre o seu evento."
              description="Preencha os dados para solicitar uma proposta personalizada."
              openingMessage="Olá, Jamilly! Gostaria de solicitar uma proposta de palestra ou experiência corporativa."
              submitLabel="Solicitar proposta de palestra"
              fields={formFields}
            />
          </Reveal>
        </div>
      </section>
    </main>
  )
}
