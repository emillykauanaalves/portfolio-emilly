import Link from 'next/link'
import { Suspense } from 'react'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { getFocalPoint } from '@/lib/focalPoint'

async function ListaSeries() {
  const series = await client.fetch(
    `*[_type == "ensaio"] | order(coalesce(ordem, 999) asc, ano desc, _createdAt desc){
      _id,
      titulo,
      ano,
      "slug": slug.current,
      capa,
      "totalFotos": count(fotos)
    }`
  )

  if (!series?.length) {
    return <p className="text-sm text-neutral-500">Nenhuma série publicada ainda.</p>
  }

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      {series.map((item: any) => {
        const capaUrl = item.capa
          ? urlFor(item.capa).width(1200).auto('format').url()
          : null

        const qtdFotos = item.totalFotos
          ? item.totalFotos === 1
            ? '1 foto'
            : `${item.totalFotos} fotos`
          : ''

        const metaHover = [item.ano, qtdFotos].filter(Boolean).join(' · ')
        const metaAbaixo = [qtdFotos, item.ano].filter(Boolean).join(' · ')

        return (
          <Link
            key={item._id}
            href={`/fotografia/${item.slug}`}
            className="block w-full"
          >
            <div className="group relative aspect-[3/2] w-full overflow-hidden bg-neutral-200">
              {capaUrl ? (
                <img
                  src={capaUrl}
                  alt={item.titulo}
                  style={{ objectPosition: getFocalPoint(item.capa) }}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-xs text-neutral-400">
                  Sem capa
                </div>
              )}
              {item.premio && (
                <span className="absolute left-3 top-3 z-10 flex items-center gap-1 bg-[#141414]/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-amber-300 backdrop-blur-xs">
                  <span>★</span>
                  <span>Premiado</span>
                </span>
              )}

              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#FAFAFA]/85 p-5 text-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {metaHover && (
                  <span className="mb-2 text-[10px] uppercase tracking-[0.22em] text-neutral-500">
                    {metaHover}
                  </span>
                )}
                <h2 className="font-serif text-xl font-medium tracking-tight text-[#141414]">
                  {item.titulo}
                </h2>
              </div>
            </div>

            {/* Informações abaixo do card (mesmo padrão de Audiovisual) */}
            <div className="mt-3 flex items-baseline justify-between gap-3">
              <h2 className="font-serif text-base sm:text-lg font-medium tracking-tight text-[#141414] leading-snug">
                {item.titulo}
              </h2>
              {metaAbaixo && (
                <span className="shrink-0 text-[11px] uppercase tracking-[0.16em] text-neutral-500">
                  {metaAbaixo}
                </span>
              )}
            </div>
          </Link>
        )
      })}
    </div>
  )
}

export default function FotografiaPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-8 sm:py-10">
      <header className="mb-8">
        <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#141414]">
          Fotografia
        </h1>
        <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-neutral-500">
          Séries fotográficas entre o documental, a rua e a cobertura cultural.
        </p>
      </header>

      <Suspense fallback={<p className="text-xs uppercase tracking-widest text-neutral-400">Carregando...</p>}>
        <ListaSeries />
      </Suspense>
    </main>
  )
}