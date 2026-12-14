'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

export type VideoItem = {
  _id: string
  titulo: string
  ano?: number
  premio?: string
  duracao?: string
  slug?: string
  formato: 'horizontal' | 'vertical'
  modoExibicao: 'pagina' | 'modal'
  youtubeId: string | null
  instagramEmbedUrl: string | null
  linkOriginal: string | null
  capaUrl: string | null
  capaPos: string
}

const LOTE = 6

export function AudiovisualGrid({ videos }: { videos: VideoItem[] }) {
  const [modalVideo, setModalVideo] = useState<VideoItem | null>(null)
  const [visiveisHorizontais, setVisiveisHorizontais] = useState(LOTE)
  const [visiveisVerticais, setVisiveisVerticais] = useState(LOTE)

  useEffect(() => {
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalVideo(null)
    }
    window.addEventListener('keydown', aoTeclar)
    return () => window.removeEventListener('keydown', aoTeclar)
  }, [])

  const horizontais = videos.filter((v) => v.formato !== 'vertical')
  const verticais = videos.filter((v) => v.formato === 'vertical')

  const restantesHorizontais = horizontais.length - visiveisHorizontais
  const proximoLoteHorizontais = Math.min(LOTE, restantesHorizontais)

  const restantesVerticais = verticais.length - visiveisVerticais
  const proximoLoteVerticais = Math.min(LOTE, restantesVerticais)

  const renderCard = (item: VideoItem, isVertical: boolean) => {
    const isInstagram = Boolean(item.instagramEmbedUrl)
    const isModal = item.modoExibicao === 'modal' || !item.slug || isInstagram
    const aspectClass = isVertical ? 'aspect-[9/16]' : 'aspect-video'

    const metaHover = [
      isInstagram ? 'Instagram' : null,
      item.ano,
      item.duracao,
    ]
      .filter(Boolean)
      .join(' · ')

    const metaAbaixo = isVertical
      ? item.ano
        ? String(item.ano)
        : ''
      : [item.duracao, item.ano].filter(Boolean).join(' · ')

    const conteudo = (
      <>
        <div className={`group relative ${aspectClass} w-full overflow-hidden bg-neutral-200`}>
          {item.capaUrl ? (
            <img
              src={item.capaUrl}
              alt={item.titulo}
              style={{ objectPosition: item.capaPos }}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center px-4 text-center text-xs text-neutral-400">
              {isInstagram ? 'Suba uma capa no /studio' : 'Sem capa'}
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
              <span className="text-[10px] uppercase tracking-[0.22em] text-neutral-500 mb-2">
                {metaHover}
              </span>
            )}
            <h3 className="font-serif text-xl font-medium tracking-tight text-[#141414]">
              {item.titulo}
            </h3>
          </div>
        </div>

        {/* Informações abaixo do card (visível no PC e no celular) */}
        <div className="mt-3 flex items-baseline justify-between gap-3">
          <h3 className="font-serif text-base sm:text-lg font-medium tracking-tight text-[#141414] leading-snug">
            {item.titulo}
          </h3>
          {metaAbaixo && (
            <span className="shrink-0 text-[11px] uppercase tracking-[0.16em] text-neutral-500">
              {metaAbaixo}
            </span>
          )}
        </div>
      </>
    )

    if (isModal) {
      return (
        <button
          key={item._id}
          type="button"
          onClick={() => setModalVideo(item)}
          className="text-left cursor-pointer w-full"
        >
          {conteudo}
        </button>
      )
    }

    return (
      <Link key={item._id} href={`/audiovisual/${item.slug}`} className="block w-full">
        {conteudo}
      </Link>
    )
  }

  return (
    <>
      {/* Seção 1: Vídeos Horizontais */}
      {horizontais.length > 0 && (
        <section className="mb-16">
          <h2 className="mb-6 text-xs uppercase tracking-[0.2em] text-neutral-500">
            Filmes & Projetos
          </h2>
          <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2">
            {horizontais
              .slice(0, visiveisHorizontais)
              .map((item) => renderCard(item, false))}
          </div>

          {restantesHorizontais > 0 && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setVisiveisHorizontais((v) => v + LOTE)}
                className="border border-[#141414] px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#141414] transition-colors duration-300 hover:bg-[#141414] hover:text-[#FAFAFA] cursor-pointer"
              >
                Ver mais {proximoLoteHorizontais}{' '}
                {proximoLoteHorizontais === 1 ? 'vídeo' : 'vídeos'}
              </button>
            </div>
          )}
        </section>
      )}

      {/* Seção 2: Vídeos Verticais (Reels / Shorts) */}
      {verticais.length > 0 && (
        <section>
          <h2 className="mb-6 text-xs uppercase tracking-[0.2em] text-neutral-500">
            Verticais & Social
          </h2>
          <div className="grid grid-cols-2 items-start gap-5 sm:grid-cols-3 md:gap-8">
            {verticais
              .slice(0, visiveisVerticais)
              .map((item) => renderCard(item, true))}
          </div>

          {restantesVerticais > 0 && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setVisiveisVerticais((v) => v + LOTE)}
                className="border border-[#141414] px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#141414] transition-colors duration-300 hover:bg-[#141414] hover:text-[#FAFAFA] cursor-pointer"
              >
                Ver mais {proximoLoteVerticais}{' '}
                {proximoLoteVerticais === 1 ? 'vídeo' : 'vídeos'}
              </button>
            </div>
          )}
        </section>
      )}

      {/* Modal Escuro (YouTube ou Instagram) */}
      {/* Modal Escuro (YouTube ou Instagram) */}
      {modalVideo && (modalVideo.youtubeId || modalVideo.instagramEmbedUrl) && (
        <div
          onClick={() => setModalVideo(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-6 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative flex flex-col ${
              modalVideo.instagramEmbedUrl
                ? 'w-[92vw] max-w-[420px]'
                : modalVideo.formato === 'vertical'
                  ? 'w-[min(90vw,41vh)]'
                  : 'w-[90vw] max-w-4xl'
            }`}
          >
            {/* Cabeçalho centralizado: Fechar em cima e título embaixo */}
            <div className="mb-4 flex flex-col items-center gap-2 text-center">
              <button
                type="button"
                onClick={() => setModalVideo(null)}
                className="text-xs uppercase tracking-[0.2em] text-white/70 transition-colors hover:text-white cursor-pointer"
              >
                Fechar ✕
              </button>

              <p className="font-serif text-base sm:text-lg leading-snug text-white/95 text-pretty">
                {modalVideo.titulo}
              </p>
              {modalVideo.premio && (
                <p className="inline-flex items-center gap-1.5 border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-[11px] text-amber-200">
                  <span>★</span>
                  <span>{modalVideo.premio}</span>
                </p>
              )}
            </div>

            {/* Player */}
            {modalVideo.youtubeId ? (
              <div
                className={
                  modalVideo.formato === 'vertical'
                    ? 'aspect-[9/16] w-full bg-black'
                    : 'aspect-video w-full bg-black'
                }
              >
                <iframe
                  src={`https://www.youtube.com/embed/${modalVideo.youtubeId}?autoplay=1&rel=0`}
                  title={modalVideo.titulo}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                />
              </div>
            ) : (
              <div className="h-[65vh] max-h-[620px] w-full overflow-hidden bg-white">
                <iframe
                  src={modalVideo.instagramEmbedUrl!}
                  title={modalVideo.titulo}
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            )}

            {/* Botão inferior só para Instagram, com mais respiro */}
            {modalVideo.instagramEmbedUrl && modalVideo.linkOriginal && (
              <div className="mt-6 flex justify-center">
                <a
                  href={modalVideo.linkOriginal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-white/40 px-5 py-2 text-[11px] uppercase tracking-[0.18em] text-white/90 transition-colors hover:border-white hover:bg-white hover:text-[#141414]"
                >
                  Ver no Instagram ↗
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}