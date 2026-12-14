import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { GaleriaCarrossel, type FotoItem } from '@/components/GaleriaCarrossel'

async function ConteudoEnsaio({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  const [ensaio, todosEnsaios] = await Promise.all([
    client.fetch(
      `*[_type == "ensaio" && slug.current == $slug][0]{
        titulo, ano, premio, texto, fotos
      }`,
      { slug }
    ),
    client.fetch(`*[_type == "ensaio"] | order(coalesce(ordem, 999) asc, ano desc, _createdAt desc){
      titulo, "slug": slug.current
    }`),
  ])

  if (!ensaio) notFound()

  const fotos: FotoItem[] = (ensaio.fotos || []).map((f: any) => ({
    url: urlFor(f).width(1800).auto('format').url(),
    legenda: f.legenda,
  }))

  return (
    <article>
      <Link
        href="/fotografia"
        className="mb-8 inline-block text-xs uppercase tracking-[0.18em] text-neutral-500 transition-colors hover:text-[#141414]"
      >
        ← Voltar para Fotografia
      </Link>

      <header className="mx-auto max-w-2xl mb-10">
        {ensaio.ano && (
          <p className="mb-2 text-xs uppercase tracking-[0.2em] text-neutral-500">
            {ensaio.ano}
          </p>
        )}
        <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#141414] mb-6">
          {ensaio.titulo}
        </h1>
        {ensaio.premio && (
          <p className="-mt-2 mb-6 inline-flex items-center gap-1.5 bg-[#141414] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-amber-300">
            <span>★</span>
            <span>{ensaio.premio}</span>
          </p>
        )}
        {ensaio.texto && (
          <p className="text-base leading-relaxed text-neutral-700 whitespace-pre-line">
            {ensaio.texto}
          </p>
        )}
      </header>

      <hr className="border-neutral-200" />

      <GaleriaCarrossel fotos={fotos} tituloEnsaio={ensaio.titulo} />

      {/* Índice rápido de outros ensaios no rodapé (inspirado na referência) */}
      {todosEnsaios?.length > 1 && (
        <nav className="mt-16 border-t border-neutral-200 pt-10 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm">
          {todosEnsaios.map((item: any) => (
            <Link
              key={item.slug}
              href={`/fotografia/${item.slug}`}
              className={
                item.slug === slug
                  ? 'font-medium text-[#141414]'
                  : 'text-neutral-400 transition-colors hover:text-[#141414]'
              }
            >
              {item.titulo}
            </Link>
          ))}
        </nav>
      )}
    </article>
  )
}

export default function EnsaioDetalhePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  return (
    <main className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
      <Suspense fallback={<p className="text-xs uppercase tracking-widest text-neutral-400">Carregando...</p>}>
        <ConteudoEnsaio params={params} />
      </Suspense>
    </main>
  )
}