import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { WHATSAPP_URL } from '@/lib/site'
import { cn } from '@/lib/utils'

export function ContactLink({ children = 'Falar no WhatsApp', className }: { children?: ReactNode; className?: string }) {
  return <a className={cn('cta', className)} href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
    {children}<ArrowUpRight size={18} aria-hidden="true" />
    <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
  </a>
}
