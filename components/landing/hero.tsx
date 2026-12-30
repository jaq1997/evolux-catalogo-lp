import { ArrowDown, Check } from 'lucide-react'
import { ContactLink } from './contact-link'
import { PhoneMockup } from './phone-mockup'

export function Hero() {
  return <section id="top" className="hero section-pad" aria-labelledby="hero-title">
    <div className="shell hero-grid">
      <div>
        <span className="tag">EVOLUX CATÁLOGO</span>
        <h1 id="hero-title">Para serviços.<br />Para produtos.<br /><span>Uma vitrine com a cara do teu negócio.</span></h1>
        <p className="lead">Categorias, fotos, preços e informações organizados para quem chega entender, comparar e chamar sabendo o que procura.</p>
        <div className="hero-actions"><a className="cta" href="#demo">Espiar a demonstração<ArrowDown size={18} aria-hidden="true" /></a><ContactLink className="cta-outline" /></div>
      </div>
      <div className="hero-visual">
        <div className="visual-note"><span className="note-line" />Teu negócio, bem apresentado.</div>
        <PhoneMockup variant="servicos" className="hero-phone" />
        <div className="visual-stamp"><Check size={18} aria-hidden="true" /> Mais clareza.<br />Mais contexto.</div>
        <p className="caption">Demonstração fictícia · Serviços</p>
      </div>
    </div>
  </section>
}
