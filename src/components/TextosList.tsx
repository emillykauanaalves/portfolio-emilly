'use client'

import { useMemo, useState } from 'react'

export type TextoItem = {
  _id: string
  titulo: string
  tipo: 'editorial' | 'institucional'
  veiculo?: string
  ano?: number
  premio?: string
  resumo?: string
  linkExterno: string
  capaUrl: string | null
  capaPos: string
}

type Filtro = 'todas' | 'editorial' | 'institucional'

const FILTROS: { valor: Filtro; label: string }[] = [
  { valor: 'todas', label: 'Todas' },
  { valor: 'editorial', label: 'Reportagens' },
  { valor: 'institucional', label: 'Institucionais' },
]

export function TextosList({ itens }: { itens: TextoItem[] }) {
  const [filtroAtivo, setFiltroAtivo] = useState<Filtro>('todas')

  const itensFiltrados = useMemo(() => {
    if (filtroAtivo === 'todas') return itens
    return itens.filter((item) => item.tipo === filtroAtivo)
  }, [itens, filtroAtivo])

  return (
    <div>
      {/* Botões de filtro */}
      <div className="mb-8 flex flex-wrap gap-2">
        {FILTROS.map((filtro) => {
          const ativo = filtroAtivo === filtro.valor
          return (
            <button
              key={filtro.valor}
              type="button"
              onClick={() => setFiltroAtivo(filtro.valor)}
              className={`border px-3.5 py-1.5 text-[11px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                ativo
                  ? 'border-[#141414] bg-[#141414] text-[#FAFAFA]'
                  : 'border-neutral-300 bg-transparent text-neutral-600 hover:border-[#141414] hover:text-[#141414]'
              }`}
            >
              {filtro.label}
            </button>
          )
        })}
      </div>

      {/* Lista filtrada */}
      {itensFiltrados.length === 0 ? (
        <p className="text-sm text-neutral-500">
          Nenhuma publicação nesta categoria ainda.
        </p>
      ) : (
        <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
          {itensFiltrados.map((item) => (
            <a
              key={item._id}
              href={item.linkExterno}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-5 py-8 md:flex-row md:items-center md:gap-8"
            >
              {item.capaUrl && (
                <div className="aspect-[16/10] w-full shrink-0 overflow-hidden bg-neutral-200 md:w-56">
                  <img
                    src={item.capaUrl}
                    alt={item.titulo}
                    style={{ objectPosition: item.capaPos }}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
              )}

              <div className="flex flex-1 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
                <div className="max-w-2xl">
                  <p className="mb-1.5 text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                    {item.veiculo || 'Publicação'}
                    {item.ano ? ` · ${item.ano}` : ''}
                  </p>
                  <h2 className="font-serif text-xl sm:text-2xl font-medium tracking-tight text-[#141414] text-pretty transition-opacity group-hover:opacity-65">
                    {item.titulo}
                  </h2>
                  {item.premio && (
                    <p className="mt-2 inline-flex items-center gap-1.5 bg-[#141414] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-amber-300">
                      <span>★</span>
                      <span>{item.premio}</span>
                    </p>
                  )}
                  {item.resumo && (
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600 text-pretty">
                      {item.resumo}
                    </p>
                  )}
                </div>

                <span className="shrink-0 text-xs uppercase tracking-[0.18em] text-neutral-500 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#141414]">
                  Ler texto ↗
                </span>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  )
}