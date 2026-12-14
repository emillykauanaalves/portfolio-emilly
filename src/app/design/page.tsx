import { Suspense } from 'react'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { getFocalPoint } from '@/lib/focalPoint'
import { DesignGrid, type DesignItem, type DesignSlide } from '@/components/DesignGrid'

async function ListaDesign() {
  const projetos = await client.fetch(
    `*[_type == "design"] | order(coalesce(ordem, 999) asc, ano desc, _createdAt desc){
      _id,
      titulo,
      categoria,
      premio,
      ano,
      descricao,
      linkExterno,
      capa,
      galeria,
      "videoUrl": arquivoVideo.asset->url
    }`
  )

  if (!projetos?.length) {
    return (
      <p className="text-sm text-neutral-500">
        Nenhum projeto de design publicado ainda.
      </p>
    )
  }

  const itens: DesignItem[] = projetos
    .filter((item: any) => Boolean(item.capa))
    .map((item: any) => {
      const slides: DesignSlide[] = [
        {
          url: urlFor(item.capa).width(1800).auto('format').url(),
        },
        ...(item.galeria || []).map((img: any) => ({
          url: urlFor(img).width(1800).auto('format').url(),
          legenda: img.legenda || undefined,
        })),
      ]

      return {
        _id: item._id,
        titulo: item.titulo,
        categoria: item.categoria || 'Design',
        premio: item.premio || undefined,
        ano: item.ano,
        descricao: item.descricao,
        linkExterno: item.linkExterno || undefined,
        videoUrl: item.videoUrl || undefined,
        capaUrl: urlFor(item.capa).width(900).auto('format').url(),
        capaPos: getFocalPoint(item.capa),
        slides,
      }
    })

  return <DesignGrid itens={itens} />
}

export default function DesignPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-8 sm:py-10">
      <header className="mb-8">
        <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#141414]">
          Design
        </h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-neutral-500">
          Peças gráficas, infográficos, carrosséis, banners e projetos visuais.
        </p>
      </header>

      <Suspense
        fallback={
          <p className="text-xs uppercase tracking-widest text-neutral-400">
            Carregando...
          </p>
        }
      >
        <ListaDesign />
      </Suspense>
    </main>
  )
}