import Link from 'next/link'
import { Suspense } from 'react'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { getFocalPoint } from '@/lib/focalPoint'

async function ConteudoReportagens() {
  const [config, ultimoTexto, ultimaSonora, totalTextos, totalSonoras] =
    await Promise.all([
      client.fetch(`*[_type == "configuracoes"][0]{ capaTextos, capaSonoras }`),
      client.fetch(`*[_type == "texto"] | order(_createdAt desc)[0]{ capa }`),
      client.fetch(`*[_type == "sonora"] | order(_createdAt desc)[0]{ capa }`),
      client.fetch(`count(*[_type == "texto"])`),
      client.fetch(`count(*[_type == "sonora"])`),
    ])

  const imagemTextos = config?.capaTextos || ultimoTexto?.capa
  const capaTextos = imagemTextos
    ? urlFor(imagemTextos).width(1200).height(900).fit('crop').auto('format').url()
    : null

  const imagemSonoras = config?.capaSonoras || ultimaSonora?.capa
  const capaSonoras = imagemSonoras
    ? urlFor(imagemSonoras).width(1200).height(900).fit('crop').auto('format').url()
    : null

  const cards = [
    {
      href: '/reportagens/textuais',
      titulo: 'Reportagens Textuais',
      descricao: 'Matérias, reportagens escritas e publicações editoriais.',
      contagem:
        (totalTextos || 0) === 1
          ? '1 publicação'
          : `${totalTextos || 0} publicações`,
      capa: capaTextos,
      pos: getFocalPoint(imagemTextos),
    },
    {
      href: '/reportagens/sonoras',
      titulo: 'Reportagens Sonoras',
      descricao: 'Produções em áudio, rádio e narrativas sonoras.',
      contagem:
        (totalSonoras || 0) === 1 ? '1 áudio' : `${totalSonoras || 0} áudios`,
      capa: capaSonoras,
      pos: getFocalPoint(imagemSonoras),
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {cards.map((card) => (
        <Link
          key={card.href}
          href={card.href}
          className="group relative block h-[300px] sm:h-[360px] w-full overflow-hidden bg-neutral-900"
        >
          {card.capa && (
            <img
              src={card.capa}
              alt={card.titulo}
              style={{ objectPosition: card.pos }}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent transition-opacity duration-300 group-hover:opacity-90" />

          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 text-white">
            <div>
              <p className="font-serif text-2xl sm:text-3xl font-medium tracking-tight">
                {card.titulo}
              </p>
              <p className="mt-1.5 text-xs sm:text-sm text-white/75">
                {card.descricao}
              </p>
              <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-white/65">
                {card.contagem}
              </p>
            </div>
            <span className="shrink-0 text-xl text-white/80 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white">
              →
            </span>
          </div>
        </Link>
      ))}
    </div>
  )
}

export default function ReportagensPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-8 sm:py-12">
      <header className="mb-8">
        <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#141414]">
          Reportagens
        </h1>
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-neutral-500">
          Produções jornalísticas divididas entre reportagens escritas e narrativas em áudio.
        </p>
      </header>

      <Suspense
        fallback={
          <p className="text-xs uppercase tracking-widest text-neutral-400">
            Carregando...
          </p>
        }
      >
        <ConteudoReportagens />
      </Suspense>
    </main>
  )
}