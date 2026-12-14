import { Suspense } from 'react'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { getYouTubeId, getYouTubeThumbnail } from '@/lib/youtube'
import { getInstagramEmbedUrl } from '@/lib/instagram'
import { getFocalPoint } from '@/lib/focalPoint'
import { AudiovisualGrid, type VideoItem } from '@/components/AudiovisualGrid'

async function ListaVideos() {
  const dados = await client.fetch(`*[_type == "video"] | order(coalesce(ordem, 999) asc, ano desc, _createdAt desc){
    _id, titulo, ano, premio, duracao, "slug": slug.current, formato, modoExibicao, youtubeUrl, capa
  }`)

  const videos: VideoItem[] = (dados || []).map((item: any) => ({
    _id: item._id,
    titulo: item.titulo,
    ano: item.ano,
    premio: item.premio || undefined,
    duracao: item.duracao,
    slug: item.slug,
    formato: item.formato || 'horizontal',
    modoExibicao: item.modoExibicao || 'pagina',
    youtubeId: getYouTubeId(item.youtubeUrl),
    instagramEmbedUrl: getInstagramEmbedUrl(item.youtubeUrl),
    linkOriginal: item.youtubeUrl || null,
    capaUrl: item.capa
      ? urlFor(item.capa).width(1200).auto('format').url()
      : getYouTubeThumbnail(item.youtubeUrl),
    capaPos: getFocalPoint(item.capa),
  }))

  if (videos.length === 0) {
    return <p className="text-sm text-neutral-500">Nenhum vídeo publicado ainda.</p>
  }

  return <AudiovisualGrid videos={videos} />
}

export default function AudiovisualPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-8 sm:py-10">
      <header className="mb-8">
        <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#141414]">
          Audiovisual
        </h1>
        <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-neutral-500">
          Documentários, curtas, cobertura de oficinas/eventos e demais produções verticais.
        </p>
      </header>

      <Suspense fallback={<p className="text-xs uppercase tracking-widest text-neutral-400">Carregando...</p>}>
        <ListaVideos />
      </Suspense>
    </main>
  )
}