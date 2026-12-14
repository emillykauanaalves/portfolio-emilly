'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/audiovisual', label: 'Audiovisual' },
  { href: '/reportagens', label: 'Reportagens' },
  { href: '/fotografia', label: 'Fotografia' },
  { href: '/design', label: 'Design' },
  { href: '/contato', label: 'Contato' },
]

export function Footer() {
  const pathname = usePathname()

  // Esconde o rodapé dentro do painel admin
  if (pathname.startsWith('/studio')) return null

  const anoAtual = new Date().getFullYear()

  return (
    <footer className="mt-12 border-t border-neutral-800/80 bg-[#141414] text-[#FAFAFA]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-9 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-serif text-sm uppercase tracking-[0.18em] text-[#FAFAFA]">
            Emilly Kauana Alves
          </p>
          <p className="mt-1.5 text-xs text-neutral-400">
            © {anoAtual} · Curitiba, PR
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs font-medium uppercase tracking-[0.18em] text-neutral-300 transition-colors hover:text-[#FAFAFA]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  )
}