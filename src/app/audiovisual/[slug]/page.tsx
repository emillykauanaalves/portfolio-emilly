import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { getYouTubeId } from '@/lib/youtube'

async function ConteudoVideo({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  const video = await client.fetch(
    `*[_type == "video" && slug.current == $slug][0]{
      titulo, ano, premio, duracao, youtubeUrl, sinopse, fichaTecnica, galeria
    }`,
    { slug }
  )

  if (!video) notFound()

  const youtubeId = getYouTubeId(video.youtubeUrl)
  const meta = [video.ano, video.duracao].filter(Boolean).join(' · ')

  return (
    <article>
      <Link
        href="/audiovisual"
        className="mb-8 inline-block text-xs uppercase tracking-[0.18em] text-neutral-500 transition-colors hover:text-[#141414]"
      >
        ← Voltar para Audiovisual
      </Link>

      {/* Player principal */}
      {youtubeId && (
        <div className="mb-10 aspect-video w-full overflow-hidden bg-black">
          <iframe
            src={`https://www.youtube.com/embed/${youtubeId}?rel=0`}
            title={video.titulo}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full"
          />
        </div>
      )}

      {/* Cabeçalho do filme (largura total) */}
      <header className="mb-8">
        {meta && (
          <p className="mb-2 text-xs uppercase tracking-[0.2em] text-neutral-500">
            {meta}
          </p>
        )}
        <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#141414]">
          {video.titulo}
        </h1>
        {video.premio && (
          <p className="mt-3 inline-flex items-center gap-1.5 bg-[#141414] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-amber-300">
            <span>★</span>
            <span>{video.premio}</span>
          </p>
        )}
      </header>

      {/* Sinopse e Ficha Técnica alinhadas no topo */}
      {(video.sinopse || video.fichaTecnica) && (
        <div className="grid grid-cols-1 gap-10 border-t border-neutral-200 pt-8 md:grid-cols-12">
          {video.sinopse && (
            <div className={video.fichaTecnica ? 'md:col-span-7' : 'md:col-span-12'}>
              <h2 className="mb-3 text-xs uppercase tracking-[0.2em] text-neutral-500">
                Sinopse
              </h2>
              <p className="text-base leading-relaxed text-neutral-700 whitespace-pre-line text-pretty max-w-2xl">
                {video.sinopse}
              </p>
            </div>
          )}

          {video.fichaTecnica && (
            <aside
              className={
                video.sinopse
                  ? 'md:col-span-5 md:border-l md:border-neutral-200 md:pl-8'
                  : 'md:col-span-12'
              }
            >
              <h2 className="mb-3 text-xs uppercase tracking-[0.2em] text-neutral-500">
                Ficha técnica
              </h2>
              <p className="text-sm leading-7 text-neutral-700 whitespace-pre-line">
                {video.fichaTecnica}
              </p>
            </aside>
          )}
        </div>
      )}

      {/* Galeria opcional de frames/bastidores */}
      {video.galeria && video.galeria.length > 0 && (
        <section className="mt-16 border-t border-neutral-200 pt-10">
          <h2 className="mb-6 text-xs uppercase tracking-[0.2em] text-neutral-500">
            Frames & Bastidores
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {video.galeria.map((foto: any, idx: number) => (
              <figure key={foto._key || idx}>
                <img
                  src={urlFor(foto).width(1400).auto('format').url()}
                  alt={foto.legenda || video.titulo}
                  className="w-full object-cover bg-neutral-200"
                />
                {foto.legenda && (
                  <figcaption className="mt-2 text-xs text-neutral-500">
                    {foto.legenda}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </section>
      )}
    </article>
  )
}

export default function VideoDetalhePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  return (
    <main className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
      <Suspense fallback={<p className="text-xs uppercase tracking-widest text-neutral-400">Carregando...</p>}>
        <ConteudoVideo params={params} />
      </Suspense>
    </main>
  )
}