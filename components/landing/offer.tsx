import { Check, Info } from 'lucide-react'
import { ContactLink } from './contact-link'

export function Offer() {
  return <section id="oferta" className="section-pad offer-section" aria-labelledby="offer-title"><div className="shell">
    <div className="offer-panel" data-reveal>
      <div><span className="eyebrow">EVOLUX CATÁLOGO · IMPLANTAÇÃO PERSONALIZADA</span><h2 id="offer-title">Uma vitrine pronta pra apresentar teu negócio com clareza.</h2><p>Com a tua identidade e as informações que ajudam teu cliente a escolher.</p><ul><li><Check aria-hidden="true" />Organização para serviços ou produtos</li><li><Check aria-hidden="true" />Implantação personalizada</li><li><Check aria-hidden="true" />Compra e atendimento pelo WhatsApp</li></ul></div>
      <div className="offer-action"><span>Implantação do Catálogo Digital</span><strong>R$ 497</strong><ContactLink className="cta-light" /><p>Condições formais e próximos passos apresentados na conversa e na proposta.</p></div>
    </div>
    <aside className="transparency" aria-labelledby="before-title"><Info size={23} aria-hidden="true" /><div><h3 id="before-title">Antes de contratar, tudo precisa estar claro.</h3><p>Forma de pagamento, hospedagem, suporte, renovação, escopo e prazo de entrega precisam ser alinhados na proposta antes da contratação.</p></div></aside>
  </div></section>
}
