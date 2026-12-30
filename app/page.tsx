import { SiteHeader } from '@/components/landing/site-header'
import { Hero } from '@/components/landing/hero'
import { Problem } from '@/components/landing/problem'
import { Benefits } from '@/components/landing/benefits'
import { Demonstrations } from '@/components/landing/demonstrations'
import { HowItWorks } from '@/components/landing/how-it-works'
import { Offer } from '@/components/landing/offer'
import { Faq } from '@/components/landing/faq'
import { SiteFooter } from '@/components/landing/site-footer'
import { ContactLink } from '@/components/landing/contact-link'
import { ScrollReveal } from '@/components/landing/scroll-reveal'

export default function Page() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <SiteHeader />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Problem />
        <Benefits />
        <Demonstrations />
        <HowItWorks />
        <Offer />
        <Faq />
        <section className="final-section section-pad" aria-labelledby="final-title">
          <div className="shell" data-reveal>
            <span className="eyebrow">TEU PRÓXIMO PASSO</span>
            <h2 id="final-title">Teu negócio merece ser entendido <span>antes da primeira pergunta.</span></h2>
            <ContactLink>Quero ver como fica</ContactLink>
          </div>
        </section>
      </main>
      <SiteFooter />
      <ScrollReveal />
    </>
  )
}
