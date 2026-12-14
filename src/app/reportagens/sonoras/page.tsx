import Link from 'next/link'
import { Suspense } from 'react'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { getFocalPoint } from '@/lib/focalPoint'
import { getSpotifyEmbedUrl } from '@/lib/spotify'
import { SonorasList, type SonoraItem } from '@/components/SonorasList'

async function ListaSonoras() {
  const sonoras = await client.fetch(
    `*[_type == "sonora"] | order(coalesce(ordem, 999) asc, ano desc, _createdAt desc){
      _id,
      titulo,
      veiculo,
      ano,
      premio,
      resumo,
      capa,
      spotifyUrl,
      "audioUrl": arquivoAudio.asset->url
    }`
  )

  if (!sonoras?.length) {
    return (
      <p className="text-sm text-neutral-500">
        Nenhuma reportagem sonora publicada ainda.
      </p>
    )
  }

  const itens: SonoraItem[] = sonoras.map((item: any) => ({
    _id: item._id,
    titulo: item.titulo,
    veiculo: item.veiculo,
    ano: item.ano,
    premio: item.premio || undefined,
    resumo: item.resumo,
    audioUrl: item.audioUrl || null,
    spotifyEmbedUrl: getSpotifyEmbedUrl(item.spotifyUrl),
    capaUrl: item.capa
      ? urlFor(item.capa).width(600).height(600).fit('crop').auto('format').url()
      : null,
    capaPos: getFocalPoint(item.capa),
  }))

  return <SonorasList itens={itens} />
}

export default function ReportagensSonorasPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-8 sm:py-10">
      <Link
        href="/reportagens"
        className="mb-6 inline-block text-xs uppercase tracking-[0.18em] text-neutral-500 transition-colors hover:text-[#141414]"
      >
        ← Reportagens
      </Link>

      <header className="mb-8">
        <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#141414]">
          Reportagens Sonoras
        </h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-neutral-500">
          Produções em áudio, rádio e narrativas sonoras.
        </p>
      </header>

      <Suspense
        fallback={
          <p className="text-xs uppercase tracking-widest text-neutral-400">
            Carregando...
          </p>
        }
      >
        <ListaSonoras />
      </Suspense>
    </main>
  )
}