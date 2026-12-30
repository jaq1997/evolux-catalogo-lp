import { MessageCircle, Eye, SlidersHorizontal } from 'lucide-react'

const STEPS = [
  { icon: MessageCircle, title: 'A gente conversa.', text: 'No WhatsApp, entendemos teu contexto: serviços ou produtos, o que tu oferece e como atende hoje.' },
  { icon: Eye, title: 'Tu espia por dentro.', text: 'Vê a demonstração e entende como a vitrine se organiza antes de decidir os próximos passos.' },
  { icon: SlidersHorizontal, title: 'O catálogo ganha tua cara.', text: 'A implantação é personalizada. Escopo, condições e próximos passos são alinhados na conversa e na proposta.' },
]

export function HowItWorks() {
  return <section id="como" className="steps-section section-pad" aria-labelledby="steps-title"><div className="shell steps-layout">
    <div data-reveal><span className="eyebrow">COMO COMEÇA</span><h2 id="steps-title">Uma conversa.<br /><span>Um próximo passo claro.</span></h2><p className="lead">Tu não precisa chegar com tudo resolvido. Começamos pelo teu negócio.</p></div>
    <ol className="timeline" data-reveal>{STEPS.map(({ icon: Icon, title, text }) => <li key={title}><span className="timeline-icon"><Icon size={21} aria-hidden="true" /></span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol>
  </div></section>
}
