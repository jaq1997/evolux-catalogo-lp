import { ImageOff, MessageCircleQuestion, Tag } from 'lucide-react'

export function Problem() {
  return <section className="pain-section section-pad" aria-labelledby="pain-title">
    <div className="shell" data-reveal>
      <span className="eyebrow">ESSA CONVERSA TE PARECE FAMILIAR?</span>
      <div className="pain-layout">
        <h2 id="pain-title">Foto solta não é vitrine.<br />Preço escondido não ajuda a decidir.</h2>
        <div className="pain-fragments" aria-label="Perguntas frequentes de clientes">
          <p><ImageOff aria-hidden="true" />“Tem foto?”</p>
          <p><Tag aria-hidden="true" />“Quanto custa?”</p>
          <p><MessageCircleQuestion aria-hidden="true" />“Quais são as opções?”</p>
        </div>
      </div>
      <p className="pain-bottom">Teu cliente não precisa montar o quebra-cabeça sozinho.</p>
    </div>
  </section>
}
