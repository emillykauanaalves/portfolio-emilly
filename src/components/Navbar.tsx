'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const subLinksReportagens = [
  { href: '/reportagens/textuais', label: 'Textuais' },
  { href: '/reportagens/sonoras', label: 'Sonoras' },
]

export function Navbar() {
  const pathname = usePathname()
  const [menuAberto, setMenuAberto] = useState(false)
  const [reportagensMobileAberto, setReportagensMobileAberto] = useState(false)

  // Esconde o menu quando você estiver dentro do painel admin
  if (pathname.startsWith('/studio')) return null

  const estaAtivo = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`)

  const reportagensAtivo = pathname.startsWith('/reportagens')

  const fecharTudo = () => {
    setMenuAberto(false)
    setReportagensMobileAberto(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-800/80 bg-[#0A0A0A]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5">
        {/* Assinatura: nome completo tanto no PC quanto no celular */}
        <Link
          href="/"
          onClick={fecharTudo}
          className="font-serif text-base sm:text-lg tracking-[0.14em] uppercase text-[#FAFAFA] transition-opacity hover:opacity-70 whitespace-nowrap"
        >
          Emilly Kauana Alves
        </Link>

        {/* Menu Desktop */}
        <nav className="hidden lg:flex items-center gap-7">
          <Link
            href="/audiovisual"
            className={`text-xs uppercase tracking-[0.16em] transition-colors ${
              estaAtivo('/audiovisual')
                ? 'text-[#FAFAFA] font-medium'
                : 'text-neutral-400 hover:text-[#FAFAFA]'
            }`}
          >
            Audiovisual
          </Link>

          {/* Dropdown de Reportagens */}
          <div className="relative group">
            <Link
              href="/reportagens"
              className={`flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                reportagensAtivo
                  ? 'text-[#FAFAFA] font-medium'
                  : 'text-neutral-400 hover:text-[#FAFAFA]'
              }`}
            >
              <span>Reportagens</span>
              <svg
                className="h-3 w-3 transition-transform duration-200 group-hover:rotate-180"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>

            {/* Ponte invisível (pt-3) evita perder o hover ao mover o mouse para o submenu */}
            <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all duration-150 absolute left-0 top-full pt-3 min-w-[170px]">
              <div className="border border-neutral-800 bg-[#141414] py-2 shadow-xl">
                {subLinksReportagens.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    className={`block px-4 py-2.5 text-xs uppercase tracking-[0.16em] transition-colors ${
                      estaAtivo(sub.href)
                        ? 'text-[#FAFAFA] bg-neutral-800/60 font-medium'
                        : 'text-neutral-400 hover:text-[#FAFAFA] hover:bg-neutral-800/40'
                    }`}
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link
            href="/fotografia"
            className={`text-xs uppercase tracking-[0.16em] transition-colors ${
              estaAtivo('/fotografia')
                ? 'text-[#FAFAFA] font-medium'
                : 'text-neutral-400 hover:text-[#FAFAFA]'
            }`}
          >
            Fotografia
          </Link>

          <Link
            href="/design"
            className={`text-xs uppercase tracking-[0.16em] transition-colors ${
              estaAtivo('/design')
                ? 'text-[#FAFAFA] font-medium'
                : 'text-neutral-400 hover:text-[#FAFAFA]'
            }`}
          >
            Design
          </Link>

          <Link
            href="/contato"
            className={`text-xs uppercase tracking-[0.16em] transition-colors ${
              estaAtivo('/contato')
                ? 'text-[#FAFAFA] font-medium'
                : 'text-neutral-400 hover:text-[#FAFAFA]'
            }`}
          >
            Contato
          </Link>
        </nav>

        {/* Botão Minimalista (Mobile / Tablet) */}
        <button
          type="button"
          aria-label="Abrir menu"
          onClick={() => setMenuAberto(!menuAberto)}
          className="lg:hidden flex flex-col justify-center gap-1.5 p-2 -mr-2"
        >
          <span
            className={`block h-[1.5px] w-6 bg-[#FAFAFA] transition-transform duration-300 ${
              menuAberto ? 'translate-y-[4px] rotate-45' : ''
            }`}
          />
          <span
            className={`block h-[1.5px] w-6 bg-[#FAFAFA] transition-transform duration-300 ${
              menuAberto ? '-translate-y-[3.5px] -rotate-45' : ''
            }`}
          />
        </button>
      </div>

      {/* Menu Mobile aberto */}
      {menuAberto && (
        <nav className="lg:hidden border-t border-neutral-800 bg-[#0A0A0A] px-6 py-8 flex flex-col gap-6">
          <Link
            href="/audiovisual"
            onClick={fecharTudo}
            className="font-serif text-2xl text-[#FAFAFA] transition-opacity hover:opacity-60"
          >
            Audiovisual
          </Link>

          {/* Reportagens expansível no Mobile */}
          <div>
            <button
              type="button"
              onClick={() => setReportagensMobileAberto(!reportagensMobileAberto)}
              className="flex w-full items-center justify-between font-serif text-2xl text-[#FAFAFA] transition-opacity hover:opacity-60"
            >
              <span>Reportagens</span>
              <span className="text-lg text-neutral-400">
                {reportagensMobileAberto ? '−' : '+'}
              </span>
            </button>

            {reportagensMobileAberto && (
              <div className="mt-4 ml-4 flex flex-col gap-4 border-l border-neutral-800 pl-4">
                {subLinksReportagens.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    onClick={fecharTudo}
                    className="text-sm uppercase tracking-[0.16em] text-neutral-300 transition-colors hover:text-[#FAFAFA]"
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/fotografia"
            onClick={fecharTudo}
            className="font-serif text-2xl text-[#FAFAFA] transition-opacity hover:opacity-60"
          >
            Fotografia
          </Link>

          <Link
            href="/design"
            onClick={fecharTudo}
            className="font-serif text-2xl text-[#FAFAFA] transition-opacity hover:opacity-60"
          >
            Design
          </Link>

          <Link
            href="/contato"
            onClick={fecharTudo}
            className="font-serif text-2xl text-[#FAFAFA] transition-opacity hover:opacity-60"
          >
            Contato
          </Link>
        </nav>
      )}
    </header>
  )
}