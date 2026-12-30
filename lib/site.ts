export const WHATSAPP_URL = 'https://wa.me/5551993417866?text=' + encodeURIComponent('Olá! Quero conhecer o Evolux Catálogo para o meu negócio.')

// Compatibility for the unused legacy sections. No checkout is offered by this LP.
export const CHECKOUT_URL = WHATSAPP_URL

export const NAV_LINKS = [
  { label: 'Benefícios', href: '#beneficios' },
  { label: 'Demonstração', href: '#demo' },
  { label: 'Como começa', href: '#como' },
  { label: 'Oferta', href: '#oferta' },
  { label: 'Dúvidas', href: '#faq' },
] as const
