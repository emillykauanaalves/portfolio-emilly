'use client'

import { useRef, useState } from 'react'

export type SonoraItem = {
  _id: string
  titulo: string
  veiculo?: string
  ano?: number
  premio?: string
  resumo?: string
  capaUrl: string | null
  capaPos: string
  audioUrl: string | null
  spotifyEmbedUrl: string | null
}

function formatarTempo(segundos: number) {
  if (!Number.isFinite(segundos) || segundos < 0) return '00:00'
  const min = Math.floor(segundos / 60)
  const seg = Math.floor(segundos % 60)
  return `${String(min).padStart(2, '0')}:${String(seg).padStart(2, '0')}`
}

const VELOCIDADES = [1, 1.25, 1.5]

export function SonorasList({ itens }: { itens: SonoraItem[] }) {
  const audioRefs = useRef<Record<string, HTMLAudioElement | null>>({})
  const [tocandoId, setTocandoId] = useState<string | null>(null)
  const [tempos, setTempos] = useState<Record<string, number>>({})
  const [duracoes, setDuracoes] = useState<Record<string, number>>({})
  const [velocidade, setVelocidade] = useState(1)

  const alternarPlay = (id: string) => {
    const atual = audioRefs.current[id]
    if (!atual) return

    if (tocandoId === id) {
      atual.pause()
      setTocandoId(null)
      return
    }

    // Pausa qualquer outro áudio MP3 que esteja tocando
    if (tocandoId && audioRefs.current[tocandoId]) {
      audioRefs.current[tocandoId]?.pause()
    }

    atual.playbackRate = velocidade
    atual.play()
    setTocandoId(id)
  }

  const buscarTempo = (id: string, novoTempo: number) => {
    const audio = audioRefs.current[id]
    if (!audio) return
    audio.currentTime = novoTempo
    setTempos((prev) => ({ ...prev, [id]: novoTempo }))
  }

  const alternarVelocidade = () => {
    const proximoIndice = (VELOCIDADES.indexOf(velocidade) + 1) % VELOCIDADES.length
    const novaVel = VELOCIDADES[proximoIndice]
    setVelocidade(novaVel)

    if (tocandoId && audioRefs.current[tocandoId]) {
      audioRefs.current[tocandoId]!.playbackRate = novaVel
    }
  }

  return (
    <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
      {itens.map((item) => {
        const estaTocando = tocandoId === item._id
        const tempoAtual = tempos[item._id] || 0
        const duracaoTotal = duracoes[item._id] || 0
        const progresso = duracaoTotal > 0 ? (tempoAtual / duracaoTotal) * 100 : 0

        return (
          <article
            key={item._id}
            className="flex flex-col gap-6 py-8 md:flex-row md:items-center md:gap-8"
          >
            {/* Capa opcional */}
            {item.capaUrl && (
              <div className="aspect-square w-full shrink-0 overflow-hidden bg-neutral-200 md:w-36">
                <img
                  src={item.capaUrl}
                  alt={item.titulo}
                  style={{ objectPosition: item.capaPos }}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="flex-1 min-w-0">
              <p className="mb-1.5 text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                {item.veiculo || 'Reportagem Sonora'}
                {item.ano ? ` · ${item.ano}` : ''}
              </p>

              <h2 className="font-serif text-xl sm:text-2xl font-medium tracking-tight text-[#141414] text-pretty">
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

              {/* Player MP3 customizado ou Player oficial do Spotify */}
              {item.audioUrl ? (
                <div className="mt-5 flex items-center gap-4 border border-neutral-200 bg-[#F1F0EC]/70 px-4 py-3">
                  <audio
                    ref={(el) => {
                      audioRefs.current[item._id] = el
                    }}
                    src={item.audioUrl}
                    preload="metadata"
                    onLoadedMetadata={(e) => {
                      const d = e.currentTarget.duration
                      setDuracoes((prev) => ({ ...prev, [item._id]: d }))
                    }}
                    onTimeUpdate={(e) => {
                      const t = e.currentTarget.currentTime
                      setTempos((prev) => ({ ...prev, [item._id]: t }))
                    }}
                    onEnded={() => {
                      setTocandoId(null)
                      setTempos((prev) => ({ ...prev, [item._id]: 0 }))
                    }}
                  />

                  <button
                    type="button"
                    onClick={() => alternarPlay(item._id)}
                    aria-label={estaTocando ? 'Pausar áudio' : 'Tocar áudio'}
                    className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#141414] text-[#FAFAFA] transition-opacity hover:opacity-80 cursor-pointer"
                  >
                    {estaTocando ? (
                      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                        <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
                      </svg>
                    ) : (
                      <svg className="h-4 w-4 translate-x-0.5 fill-current" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    )}
                  </button>

                  <div className="flex flex-1 flex-col gap-1.5 min-w-0">
                    <div className="relative flex items-center">
                      <div className="h-[3px] w-full bg-neutral-300 overflow-hidden">
                        <div
                          className="h-full bg-[#141414] transition-[width] duration-100"
                          style={{ width: `${progresso}%` }}
                        />
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={duracaoTotal || 0}
                        step={0.1}
                        value={tempoAtual}
                        onChange={(e) => buscarTempo(item._id, Number(e.target.value))}
                        aria-label="Progresso do áudio"
                        className="absolute inset-0 h-full w-full opacity-0 cursor-pointer"
                      />
                    </div>

                    <div className="flex items-center justify-between text-[11px] tabular-nums text-neutral-500">
                      <span>{formatarTempo(tempoAtual)}</span>
                      <span>{formatarTempo(duracaoTotal)}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={alternarVelocidade}
                    title="Alterar velocidade de reprodução"
                    className="shrink-0 border border-neutral-300 px-2 py-1 text-[11px] font-medium tabular-nums text-neutral-600 transition-colors hover:border-[#141414] hover:text-[#141414] cursor-pointer"
                  >
                    {velocidade}x
                  </button>
                </div>
              ) : item.spotifyEmbedUrl ? (
                <div className="mt-5 overflow-hidden">
                  <iframe
                    src={item.spotifyEmbedUrl}
                    title={item.titulo}
                    width="100%"
                    height="152"
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    loading="lazy"
                    className="w-full border-0"
                  />
                </div>
              ) : (
                <p className="mt-4 text-xs text-neutral-400">
                  Arquivo de áudio indisponível.
                </p>
              )}
            </div>
          </article>
        )
      })}
    </div>
  )
}