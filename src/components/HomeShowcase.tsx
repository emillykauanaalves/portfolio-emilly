'use client'

import Link from 'next/link'
import { useState } from 'react'

type Props = {
  sobre: {
    fotoUrl: string | null
    fotoPos: string
    texto: string
    etiquetas: string[]
  }
  destaque: {
    titulo: string
    meta: string
    youtubeId: string | null
    capaUrl: string | null
    capaPos: string
  }
  portas: {
    capaAudiovisual: string | null
    posAudiovisual: string
    capaTextos: string | null
    posTextos: string
    capaSonoras: string | null
    posSonoras: string
    capaFotografia: string | null
    posFotografia: string
    capaDesign: string | null
    posDesign: string
    totalVideos: number
    totalTextos: number
    totalSonoras: number
    totalEnsaios: number
    totalDesign: number
  }
}

export function HomeShowcase({ sobre, destaque, portas }: Props) {
  const [tocandoDestaque, setTocandoDestaque] = useState(false)

  const cardsExplorar = [
    {
      href: '/audiovisual',
      titulo: 'Audiovisual',
      contagem:
        portas.totalVideos === 1 ? '1 projeto' : `${portas.totalVideos} projetos`,
      capa: portas.capaAudiovisual,
      pos: portas.posAudiovisual,
    },
    {
      href: '/reportagens/textuais',
      titulo: 'Textos',
      contagem:
        portas.totalTextos === 1 ? '1 publicação' : `${portas.totalTextos} publicações`,
      capa: portas.capaTextos,
      pos: portas.posTextos,
    },
    {
      href: '/reportagens/sonoras',
      titulo: 'Sonoras',
      contagem:
        portas.totalSonoras === 1 ? '1 áudio' : `${portas.totalSonoras} áudios`,
      capa: portas.capaSonoras,
      pos: portas.posSonoras,
    },
    {
      href: '/fotografia',
      titulo: 'Fotografia',
      contagem:
        portas.totalEnsaios === 1 ? '1 série' : `${portas.totalEnsaios} séries`,
      capa: portas.capaFotografia,
      pos: portas.posFotografia,
    },
    {
      href: '/design',
      titulo: 'Design',
      contagem:
        portas.totalDesign === 1 ? '1 projeto' : `${portas.totalDesign} projetos`,
      capa: portas.capaDesign,
      pos: portas.posDesign,
    },
  ]

  return (
    <div className="space-y-12">
      {/* 1. SOBRE — Claro 50/50 */}
      <section className="grid grid-cols-1 md:grid-cols-2 overflow-hidden bg-[#F1F0EC]">
        <div className="relative min-h-[260px] sm:min-h-[320px] md:min-h-[360px] bg-neutral-900">
          {sobre.fotoUrl ? (
            <img
              src={sobre.fotoUrl}
              alt="Emilly Kauana Alves"
              style={{ objectPosition: sobre.fotoPos }}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs text-neutral-500">
              Foto de perfil
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center p-7 sm:p-10 md:p-12">
          <div className="mb-3 flex items-center gap-3">
            <span className="h-[1px] w-6 bg-neutral-400" />
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-neutral-600">
              Sobre
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#141414] mb-4">
            Emilly Kauana Alves
          </h1>

          <p className="text-[15px] sm:text-base leading-relaxed text-neutral-700 whitespace-pre-line text-pretty">
            {sobre.texto}
          </p>

          {sobre.etiquetas.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {sobre.etiquetas.map((tag, idx) => (
                <span
                  key={idx}
                  className="border border-neutral-300 bg-[#FAFAFA]/70 px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-neutral-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="mt-7 flex flex-wrap items-center gap-5">
            <Link
              href="/contato"
              className="inline-block border border-[#141414] bg-[#141414] px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[#FAFAFA] transition-colors duration-300 hover:bg-transparent hover:text-[#141414]"
            >
              Contato
            </Link>

            {destaque.youtubeId && (
              <a
                href="#destaque"
                className="text-xs sm:text-sm text-neutral-600 transition-colors hover:text-[#141414]"
              >
                Ver destaque ↓
              </a>
            )}
          </div>
        </div>
      </section>

      {/* 2. DESTAQUE — Lite embed com poster e metadados */}
      {destaque.youtubeId && (
        <section id="destaque" className="scroll-mt-24">
          <h2 className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-neutral-600">
            Destaque
          </h2>

          <div className="relative aspect-video w-full overflow-hidden bg-neutral-900">
            {tocandoDestaque ? (
              <iframe
                src={`https://www.youtube.com/embed/${destaque.youtubeId}?autoplay=1&rel=0`}
                title={destaque.titulo}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            ) : (
              <button
                type="button"
                onClick={() => setTocandoDestaque(true)}
                className="group relative h-full w-full text-left cursor-pointer"
              >
                {destaque.capaUrl && (
                  <img
                    src={destaque.capaUrl}
                    alt={destaque.titulo}
                    style={{ objectPosition: destaque.capaPos }}
                    className="h-full w-full object-cover opacity-85 transition-all duration-700 group-hover:scale-[1.02] group-hover:opacity-70"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full border border-white/75 bg-black/30 backdrop-blur-xs transition-all duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-[#141414] text-white">
                    <svg className="h-6 w-6 translate-x-0.5 fill-current" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </div>

                <div className="absolute bottom-5 left-6 right-6 text-white">
                  <p className="font-serif text-xl sm:text-3xl font-medium tracking-tight">
                    {destaque.titulo}
                  </p>
                  {destaque.meta && (
                    <p className="mt-1 text-xs sm:text-sm text-white/75">
                      {destaque.meta}
                    </p>
                  )}
                </div>
              </button>
            )}
          </div>
        </section>
      )}

      {/* 3. EXPLORAR — 3 cards em cima + 2 cards largos embaixo */}
      <section>
        <h2 className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-neutral-600">
          Explorar
        </h2>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-6">
          {cardsExplorar.map((card, idx) => (
            <Link
              key={card.href}
              href={card.href}
              className={`group relative block h-[260px] sm:h-[280px] md:h-[310px] w-full overflow-hidden bg-neutral-900 ${
                idx < 3 ? 'md:col-span-2' : 'md:col-span-3'
              }`}
            >
              {card.capa && (
                <img
                  src={card.capa}
                  alt={card.titulo}
                  style={{ objectPosition: card.pos }}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300 group-hover:opacity-85" />

              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                <div>
                  <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.24em]">
                    {card.titulo}
                  </p>
                  <p className="mt-1 text-xs text-white/75">{card.contagem}</p>
                </div>
                <span className="text-lg text-white/80 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}