'use client'

import { Check, Scissors, ShoppingBag } from 'lucide-react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { PhoneMockup } from './phone-mockup'
import { ContactLink } from './contact-link'

const DEMOS = [
  { key: 'servicos', icon: Scissors, label: 'Serviços', title: 'Teu serviço começa a ser entendido antes da conversa.', description: 'Fotos, preços, descrição e duração ajudam a apresentar o que tu oferece. Quem visita pode escolher dia e horário disponível para solicitar agendamento.', features: ['Serviços organizados por categoria', 'Fotos, preços, descrição e duração', 'Escolha de dia e horário para solicitação'], note: 'Escolher um horário é uma solicitação. A confirmação do agendamento depende do processo do negócio.' },
  { key: 'produtos', icon: ShoppingBag, label: 'Produtos', title: 'As opções juntas. A escolha mais clara.', description: 'Produtos organizados por categoria, com fotos, preços e informações de escolha num lugar fixo. Teu cliente pode conhecer as opções antes de chamar.', features: ['Produtos organizados por categoria', 'Fotos e preços à vista', 'Informações para comparar e escolher'], note: 'Mirage é um projeto próprio, usado como exemplo ilustrativo de produtos. Não é um depoimento ou resultado de cliente.' },
] as const

export function Demonstrations() {
  return <section id="demo" className="demo-section section-pad" aria-labelledby="demo-title"><div className="shell">
    <div className="demo-heading" data-reveal><div><span className="eyebrow">NA PRÁTICA, FICA ASSIM</span><h2 id="demo-title">Espia <span>por dentro.</span></h2></div><p>Exemplos ilustrativos, separados por contexto. Teu negócio não precisa vender serviços e produtos ao mesmo tempo.</p></div>
    <Tabs defaultValue="servicos" className="demo-tabs">
      <TabsList aria-label="Tipo de demonstração" className="demo-tab-list">{DEMOS.map(({ key, icon: Icon, label }) => <TabsTrigger key={key} value={key} className="demo-tab"><Icon aria-hidden="true" />{label}</TabsTrigger>)}</TabsList>
      {DEMOS.map(demo => <TabsContent key={demo.key} value={demo.key} className="demo-panel"><div className="demo-grid">
        <figure className="demo-preview"><PhoneMockup variant={demo.key} /><figcaption>{demo.key === 'servicos' ? 'Amora Studio · Demonstração fictícia' : 'Mirage · Projeto próprio · Exemplo ilustrativo'}</figcaption></figure>
        <div className="demo-copy"><span className="eyebrow">PARA NEGÓCIOS DE {demo.label.toUpperCase()}</span><h3>{demo.title}</h3><p className="lead">{demo.description}</p><ul className="feature-list" aria-label={`Funcionalidades para ${demo.label.toLowerCase()}`}>{demo.features.map(feature => <li key={feature}><Check size={18} aria-hidden="true" />{feature}</li>)}</ul><p className="demo-note">{demo.note}</p><ContactLink>Quero ver como fica</ContactLink></div>
      </div></TabsContent>)}
    </Tabs>
  </div></section>
}
