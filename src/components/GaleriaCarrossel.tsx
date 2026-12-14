'use client'

import { useEffect, useState } from 'react'

export type FotoItem = {
  url: string
  legenda?: string
}

export function GaleriaCarrossel({
  fotos,
  tituloEnsaio,
}: {
  fotos: FotoItem[]
  tituloEnsaio: string
}) {
  const [indice, setIndice] = useState(0)
  const [modalAberto, setModalAberto] = useState(false)

  const anterior = () =>
    setIndice((atual) => (atual === 0 ? fotos.length - 1 : atual - 1))

  const proxima = () =>
    setIndice((atual) => (atual === fotos.length - 1 ? 0 : atual + 1))

  // Navegação por teclado (setas para passar e ESC para fechar o modal)
  useEffect(() => {
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') anterior()
      if (e.key === 'ArrowRight') proxima()
      if (e.key === 'Escape') setModalAberto(false)
    }
    window.addEventListener('keydown', aoTeclar)
    return () => window.removeEventListener('keydown', aoTeclar)
  }, [fotos.length])

  if (!fotos.length) return null

  const fotoAtual = fotos[indice]

  return (
    <>
      {/* Visualização normal na página (com régua de miniaturas embaixo) */}
      <div className="my-10">
        <div className="relative flex items-center justify-center">
          {fotos.length > 1 && (
            <button
              type="button"
              onClick={anterior}
              aria-label="Foto anterior"
              className="absolute left-0 z-10 flex h-10 w-10 items-center justify-center bg-[#FAFAFA]/80 text-neutral-600 transition-colors hover:bg-neutral-200 hover:text-[#141414] cursor-pointer"
            >
              ←
            </button>
          )}

          <figure className="flex w-full flex-col items-center px-12">
            <img
              src={fotoAtual.url}
              alt={fotoAtual.legenda || `${tituloEnsaio} — foto ${indice + 1}`}
              onClick={() => setModalAberto(true)}
              className="max-h-[75vh] w-auto object-contain cursor-zoom-in transition-opacity duration-300 hover:opacity-95"
            />

            <figcaption className="mt-4 flex flex-col items-center gap-1 text-center">
              {fotoAtual.legenda && (
                <p className="text-sm text-neutral-700 max-w-xl">{fotoAtual.legenda}</p>
              )}
              <span className="text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                {indice + 1} / {fotos.length}
              </span>
            </figcaption>
          </figure>

          {fotos.length > 1 && (
            <button
              type="button"
              onClick={proxima}
              aria-label="Próxima foto"
              className="absolute right-0 z-10 flex h-10 w-10 items-center justify-center bg-[#FAFAFA]/80 text-neutral-600 transition-colors hover:bg-neutral-200 hover:text-[#141414] cursor-pointer"
            >
              →
            </button>
          )}
        </div>

        {/* Régua de miniaturas (aparece apenas aqui, fora do modal) */}
        {fotos.length > 1 && (
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {fotos.map((foto, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndice(i)}
                className={`h-14 w-14 overflow-hidden transition-all cursor-pointer ${
                  i === indice
                    ? 'opacity-100 ring-1 ring-[#141414]'
                    : 'opacity-40 hover:opacity-80'
                }`}
              >
                <img
                  src={foto.url}
                  alt={`Miniatura ${i + 1}`}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Modal Escuro em Tela Cheia (sem a régua de miniaturas) */}
      {modalAberto && (
        <div
          onClick={() => setModalAberto(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 sm:p-8 backdrop-blur-xs"
        >
          {/* Botão Fechar no topo direito */}
          <button
            type="button"
            onClick={() => setModalAberto(false)}
            className="absolute top-5 right-6 z-20 text-xs uppercase tracking-[0.2em] text-white/70 transition-colors hover:text-white cursor-pointer"
          >
            Fechar ✕
          </button>

          {/* Seta Anterior */}
          {fotos.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                anterior()
              }}
              aria-label="Foto anterior"
              className="absolute left-3 sm:left-6 z-20 flex h-11 w-11 items-center justify-center text-lg text-white/70 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
            >
              ←
            </button>
          )}

          {/* Foto ampliada */}
          <figure
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-full max-w-[85vw] flex-col items-center"
          >
            <img
              src={fotoAtual.url}
              alt={fotoAtual.legenda || `${tituloEnsaio} — foto ${indice + 1}`}
              className="max-h-[82vh] w-auto object-contain"
            />

            <figcaption className="mt-4 flex flex-col items-center gap-1 text-center">
              {fotoAtual.legenda && (
                <p className="text-sm text-white/85 max-w-2xl">{fotoAtual.legenda}</p>
              )}
              <span className="text-[11px] uppercase tracking-[0.2em] text-white/50">
                {indice + 1} / {fotos.length}
              </span>
            </figcaption>
          </figure>

          {/* Seta Próxima */}
          {fotos.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                proxima()
              }}
              aria-label="Próxima foto"
              className="absolute right-3 sm:right-6 z-20 flex h-11 w-11 items-center justify-center text-lg text-white/70 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
            >
              →
            </button>
          )}
        </div>
      )}
    </>
  )
}