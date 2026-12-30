import { ArrowUpRight, Layers, MessageCircle, Fingerprint } from 'lucide-react'

export function Benefits() {
  return <section id="beneficios" className="section-pad" aria-labelledby="benefits-title">
    <div className="shell">
      <div className="section-intro" data-reveal><span className="eyebrow">DO ESPALHADO AO BEM APRESENTADO</span>
        <h2 id="benefits-title">O que tu oferece.<br /><span>Num lugar que faz sentido.</span></h2>
        <p className="lead">O Evolux Catálogo é uma vitrine digital para apresentar teus serviços ou produtos. As informações ficam juntas. A conversa começa com contexto.</p>
      </div>
      <div className="benefit-grid" data-reveal>
        <article className="benefit benefit-organized"><Layers aria-hidden="true" /><h3>Organizado <br />pra decidir.</h3><p>Categorias, fotos e preços num lugar fixo, sem depender de uma conversa longa pra apresentar o básico.</p><div className="organization" aria-hidden="true"><span>Fotos</span><span>Preços</span><span>Informações</span><ArrowUpRight /></div></article>
        <article className="benefit benefit-identity"><Fingerprint aria-hidden="true" /><h3>Com a tua <br />identidade.</h3><p>A vitrine apresenta teu negócio, com a tua marca e o teu jeito de se comunicar.</p><span className="identity-word" aria-hidden="true">É teu.</span></article>
        <article className="benefit benefit-context"><MessageCircle aria-hidden="true" /><h3>Conversa <br />com contexto.</h3><p>Quem chama já viu opções e informações. A conversa pode começar mais perto da decisão.</p><div className="context-note">“Vi no teu catálogo.<br />Quero saber mais.”</div></article>
      </div>
    </div>
  </section>
}
