'use client'

import { useEffect, useMemo, useRef, useState } from 'react'

export type DesignSlide = {
  url: string
  legenda?: string
}

export type DesignItem = {
  _id: string
  titulo: string
  categoria: string
  premio?: string
  ano?: number
  descricao?: string
  linkExterno?: string
  videoUrl?: string
  capaUrl: string
  capaPos: string
  slides: DesignSlide[]
}

export function DesignGrid({ itens }: { itens: DesignItem[] }) {
  const [categoriaAtiva, setCategoriaAtiva] = useState<string>('Todos')
  const [itemAberto, setItemAberto] = useState<DesignItem | null>(null)
  const [indiceSlide, setIndiceSlide] = useState(0)
  const touchStartX = useRef<number | null>(null)

  const categorias = useMemo(() => {
    const unicas = Array.from(
      new Set(itens.map((i) => i.categoria).filter(Boolean))
    )
    return ['Todos', ...unicas]
  }, [itens])

  const itensFiltrados = useMemo(() => {
    if (categoriaAtiva === 'Todos') return itens
    return itens.filter((i) => i.categoria === categoriaAtiva)
  }, [itens, categoriaAtiva])

  const abrirModal = (item: DesignItem) => {
    setItemAberto(item)
    setIndiceSlide(0)
  }

  const fecharModal = () => {
    setItemAberto(null)
    setIndiceSlide(0)
  }

  const slideAnterior = () => {
    setIndiceSlide((prev) => Math.max(0, prev - 1))
  }

  const proximoSlide = () => {
    if (!itemAberto) return
    setIndiceSlide((prev) => Math.min(itemAberto.slides.length - 1, prev + 1))
  }

  useEffect(() => {
    if (!itemAberto) return

    const overflowAnterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') fecharModal()
      if (!itemAberto.videoUrl && itemAberto.slides.length > 1) {
        if (e.key === 'ArrowLeft') setIndiceSlide((prev) => Math.max(0, prev - 1))
        if (e.key === 'ArrowRight') {
          setIndiceSlide((prev) =>
            Math.min(itemAberto.slides.length - 1, prev + 1)
          )
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = overflowAnterior
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [itemAberto])

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || !itemAberto || itemAberto.videoUrl) return
    const delta = touchStartX.current - e.changedTouches[0].clientX
    if (delta > 40) proximoSlide()
    if (delta < -40) slideAnterior()
    touchStartX.current = null
  }

  const slideAtual = itemAberto?.slides[indiceSlide]
  const temMultiplosSlides =
    Boolean(itemAberto && !itemAberto.videoUrl && itemAberto.slides.length > 1)

  const linkEhInstagram = itemAberto?.linkExterno
    ?.toLowerCase()
    .includes('instagram.com')

  return (
    <div>
      {/* Filtros por categoria */}
      {categorias.length > 2 && (
        <div className="mb-8 flex flex-wrap gap-2">
          {categorias.map((cat) => {
            const ativa = categoriaAtiva === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoriaAtiva(cat)}
                className={`border px-3.5 py-1.5 text-[11px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                  ativa
                    ? 'border-[#141414] bg-[#141414] text-[#FAFAFA]'
                    : 'border-neutral-300 bg-transparent text-neutral-600 hover:border-[#141414] hover:text-[#141414]'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>
      )}

      {/* Grade de peças */}
      <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {itensFiltrados.map((item) => (
          <button
            key={item._id}
            type="button"
            onClick={() => abrirModal(item)}
            className="group flex w-full flex-col text-left cursor-pointer"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-200">
              <img
                src={item.capaUrl}
                alt={item.titulo}
                style={{ objectPosition: item.capaPos }}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              {/* Selo de prêmio no canto superior esquerdo */}
              {item.premio && (
                <span className="absolute left-3 top-3 z-10 flex items-center gap-1 bg-[#141414]/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-amber-300 backdrop-blur-xs">
                  <span>★</span>
                  <span>Premiado</span>
                </span>
              )}

              {/* Indicador discreto de carrossel ou vídeo */}
              {item.videoUrl ? (
                <span className="absolute right-3 top-3 bg-[#141414]/80 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-[#FAFAFA] backdrop-blur-xs">
                  ▶ Vídeo
                </span>
              ) : (
                item.slides.length > 1 && (
                  <span className="absolute right-3 top-3 bg-[#141414]/80 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-[#FAFAFA] backdrop-blur-xs">
                    1/{item.slides.length}
                  </span>
                )
              )}
            </div>

            <div className="mt-3">
              <p className="text-[11px] uppercase tracking-[0.18em] text-neutral-500">
                {item.categoria}
                {item.ano ? ` · ${item.ano}` : ''}
              </p>
              <h2 className="mt-1 font-serif text-xl font-medium tracking-tight text-[#141414] transition-opacity group-hover:opacity-65">
                {item.titulo}
              </h2>
            </div>
          </button>
        ))}
      </div>

      {/* Modal estilo Social Media / Carrossel */}
      {itemAberto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={itemAberto.titulo}
          onClick={fecharModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 sm:p-6 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[94vh] w-full max-w-2xl flex-col overflow-hidden border border-neutral-800 bg-[#141414] text-[#FAFAFA]"
          >
            {/* Cabeçalho */}
            <div className="flex items-start justify-between gap-4 border-b border-neutral-800 px-5 py-4">
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                  {itemAberto.categoria}
                  {itemAberto.ano ? ` · ${itemAberto.ano}` : ''}
                </p>
                <h3 className="mt-1 font-serif text-lg sm:text-xl font-medium text-[#FAFAFA] leading-snug">
                  {itemAberto.titulo}
                </h3>
                {itemAberto.premio && (
                  <p className="mt-1.5 inline-flex items-center gap-1.5 border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-[11px] text-amber-200">
                    <span>★</span>
                    <span>{itemAberto.premio}</span>
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={fecharModal}
                aria-label="Fechar visualização"
                className="shrink-0 p-1.5 text-neutral-400 transition-colors hover:text-[#FAFAFA] cursor-pointer"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Área da Mídia (Vídeo MP4 ou Carrossel deslizante estilo Instagram) */}
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative w-full overflow-hidden bg-[#0A0A0A] select-none"
            >
              {itemAberto.videoUrl ? (
                <div className="flex items-center justify-center p-2 sm:p-4">
                  <video
                    src={itemAberto.videoUrl}
                    controls
                    autoPlay
                    playsInline
                    className="max-h-[62vh] w-auto max-w-full bg-black"
                  />
                </div>
              ) : (
                <>
                  {/* Pílula 1/N no canto superior direito (estilo Instagram) */}
                  {temMultiplosSlides && (
                    <span className="pointer-events-none absolute right-3.5 top-3.5 z-10 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-medium tabular-nums text-white backdrop-blur-xs">
                      {indiceSlide + 1}/{itemAberto.slides.length}
                    </span>
                  )}

                  {/* Faixa deslizante dos slides */}
                  <div
                    className="flex transition-transform duration-300 ease-out"
                    style={{ transform: `translateX(-${indiceSlide * 100}%)` }}
                  >
                    {itemAberto.slides.map((slide, idx) => (
                      <div
                        key={idx}
                        className="flex w-full shrink-0 items-center justify-center p-2 sm:p-4"
                      >
                        <img
                          src={slide.url}
                          alt={slide.legenda || `${itemAberto.titulo} — slide ${idx + 1}`}
                          draggable={false}
                          className="max-h-[60vh] w-auto max-w-full object-contain"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Setas circulares estilo Instagram (somem nas pontas) */}
                  {temMultiplosSlides && indiceSlide > 0 && (
                    <button
                      type="button"
                      onClick={slideAnterior}
                      aria-label="Slide anterior"
                      className="absolute left-3 top-1/2 z-10 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-[#141414] cursor-pointer"
                    >
                      ‹
                    </button>
                  )}

                  {temMultiplosSlides && indiceSlide < itemAberto.slides.length - 1 && (
                    <button
                      type="button"
                      onClick={proximoSlide}
                      aria-label="Próximo slide"
                      className="absolute right-3 top-1/2 z-10 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-[#141414] cursor-pointer"
                    >
                      ›
                    </button>
                  )}
                </>
              )}
            </div>

            {/* Bolinhas centralizadas (estilo Instagram) */}
            {temMultiplosSlides && (
              <div className="flex items-center justify-center gap-1.5 bg-[#141414] pt-3.5 pb-1">
                {itemAberto.slides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setIndiceSlide(idx)}
                    aria-label={`Ir para slide ${idx + 1}`}
                    className={`h-1.5 w-1.5 rounded-full transition-all cursor-pointer ${
                      idx === indiceSlide
                        ? 'scale-125 bg-white'
                        : 'bg-neutral-600 hover:bg-neutral-400'
                    }`}
                  />
                ))}
              </div>
            )}

            {/* Rodapé do modal: legenda, descrição e botões */}
            {((!itemAberto.videoUrl && slideAtual?.legenda) ||
              itemAberto.descricao ||
              (!itemAberto.videoUrl && !temMultiplosSlides && slideAtual) ||
              itemAberto.linkExterno) && (
              <div className="border-t border-neutral-800/80 px-5 py-4 space-y-3">
                {!itemAberto.videoUrl && slideAtual?.legenda && (
                  <p className="text-xs uppercase tracking-[0.14em] text-neutral-300">
                    {slideAtual.legenda}
                  </p>
                )}

                {itemAberto.descricao && (
                  <p className="text-sm leading-relaxed text-neutral-400 text-pretty">
                    {itemAberto.descricao}
                  </p>
                )}

                {((!itemAberto.videoUrl && !temMultiplosSlides && slideAtual) ||
                  itemAberto.linkExterno) && (
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    {!itemAberto.videoUrl && !temMultiplosSlides && slideAtual ? (
                      <a
                        href={slideAtual.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] uppercase tracking-[0.16em] text-neutral-400 transition-colors hover:text-white"
                      >
                        Ver imagem em tamanho original ↗
                      </a>
                    ) : (
                      <span />
                    )}

                    {itemAberto.linkExterno && (
                      <a
                        href={itemAberto.linkExterno}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-white/40 px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] text-white/90 transition-colors hover:border-white hover:bg-white hover:text-[#141414]"
                      >
                        {linkEhInstagram ? 'Ver no Instagram ↗' : 'Ver publicação ↗'}
                      </a>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}