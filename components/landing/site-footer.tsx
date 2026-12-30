import type { SVGProps } from 'react'
import { Mail } from 'lucide-react'
import Image from 'next/image'

import { NAV_LINKS } from '@/lib/site'

const QUICK_LINKS = NAV_LINKS

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  )
}

const SOCIALS = [
  { label: 'Instagram', icon: InstagramIcon, href: 'https://www.instagram.com/souevolux360/', target: '_blank' },
  { label: 'E-mail', icon: Mail, href: 'mailto:contatoevolux360@gmail.com' },
]

export function SiteFooter() {
  return (
    <footer className="site-footer border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <a href="#top" className="flex items-center gap-2">
              <Image src="/logo-com-tagline.svg" alt="Evolux360" width={190} height={57} className="footer-logo" />
            </a>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Ecossistema de tecnologia para pequenos negócios.

            </p>
          </div>

          <div className="flex flex-col gap-8 sm:flex-row sm:gap-16">
            <nav aria-label="Links rápidos">
              <p className="text-sm font-bold text-foreground">Navegação</p>
              <ul className="mt-4 space-y-3">
                {QUICK_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="text-sm font-bold text-foreground">Redes sociais</p>
              <div className="mt-4 flex gap-3">
                {SOCIALS.map((s) => {
                  const Icon = s.icon
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target={s.target}
                      rel={s.target === '_blank' ? 'noopener noreferrer' : undefined}
                      aria-label={s.label}
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-brand hover:text-brand"
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6">
          <p className="text-xs text-muted-foreground">
            Design e desenvolvimento humano, ponta a ponta —{' '}
            <a
              href="https://evolux360.online"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-foreground underline decoration-border underline-offset-2 transition-colors hover:text-brand"
            >
              Evolux360
            </a>
            .
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            © 2026 Evolux360. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}

