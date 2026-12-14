import Link from 'next/link'
import { Suspense } from 'react'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { getFocalPoint } from '@/lib/focalPoint'
import { TextosList, type TextoItem } from '@/components/TextosList'

async function ListaTextos() {
  const textos = await client.fetch(
    `*[_type == "texto"] | order(coalesce(ordem, 999) asc, ano desc, _createdAt desc){
      _id, titulo, tipo, veiculo, ano, premio, resumo, linkExterno, capa
    }`
  )

  if (!textos?.length) {
    return (
      <p className="text-sm text-neutral-500">
        Nenhuma reportagem textual publicada ainda.
      </p>
    )
  }

  const itens: TextoItem[] = textos.map((item: any) => ({
    _id: item._id,
    titulo: item.titulo,
    tipo: item.tipo === 'institucional' ? 'institucional' : 'editorial',
    veiculo: item.veiculo,
    ano: item.ano,
    premio: item.premio || undefined,
    resumo: item.resumo,
    linkExterno: item.linkExterno,
    capaUrl: item.capa
      ? urlFor(item.capa).width(800).height(500).fit('crop').auto('format').url()
      : null,
    capaPos: getFocalPoint(item.capa),
  }))

  return <TextosList itens={itens} />
}

export default function ReportagensTextuaisPage() {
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
          Reportagens Textuais
        </h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-neutral-500">
          Reportagens, matérias editoriais e textos institucionais publicados em portais e veículos.
        </p>
      </header>

      <Suspense
        fallback={
          <p className="text-xs uppercase tracking-widest text-neutral-400">
            Carregando...
          </p>
        }
      >
        <ListaTextos />
      </Suspense>
    </main>
  )
}