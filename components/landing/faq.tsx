'use client'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

const FAQS = [
  { q: 'Serve para serviços ou produtos?', a: 'Para negócios de serviços e para negócios de produtos, em contextos separados. Tu não precisa comercializar os dois. A apresentação é organizada conforme o teu negócio.' },
  { q: 'As demonstrações são clientes reais?', a: 'Os exemplos não são apresentados como clientes ou resultados reais. Amora Studio é uma demonstração fictícia de serviços. Mirage é um projeto próprio usado para ilustrar a organização de produtos.' },
  { q: 'Escolher horário confirma o agendamento?', a: 'Não. A escolha de dia e horário disponível é uma solicitação de agendamento. A confirmação depende do processo de atendimento do negócio.' },
  { q: 'O que significa o valor de R$ 497?', a: 'É o valor da implantação personalizada do Catálogo Digital. Forma de pagamento, hospedagem, suporte, renovação, escopo e prazo de entrega precisam ser alinhados na proposta antes da contratação.' },
  { q: 'Preciso entender de tecnologia para começar?', a: 'A conversa começa pelo que tu oferece e como atende hoje. Tu vê a demonstração, tira tuas dúvidas e recebe os próximos passos da implantação personalizada.' },
  { q: 'Como começo?', a: 'Chama no WhatsApp para conhecer a demonstração e conversar sobre teu negócio. As condições formais e os próximos passos são apresentados na conversa e na proposta.' },
]

export function Faq() {
  return <section id="faq" className="faq-section section-pad" aria-labelledby="faq-title"><div className="shell faq-layout">
    <div data-reveal><span className="eyebrow">SEM DEIXAR PONTA SOLTA</span><h2 id="faq-title">Dúvidas<br /><span>honestas.</span></h2><p className="lead">O que tu precisa saber antes do próximo passo.</p></div>
    <Accordion className="faq-list">{FAQS.map((item, i) => <AccordionItem key={item.q} value={`faq-${i}`} className="faq-item"><AccordionTrigger className="faq-trigger">{item.q}</AccordionTrigger><AccordionContent className="faq-answer">{item.a}</AccordionContent></AccordionItem>)}</Accordion>
  </div></section>
}
