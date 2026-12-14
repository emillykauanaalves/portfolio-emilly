import { Suspense } from 'react'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { getYouTubeId, getYouTubeThumbnail } from '@/lib/youtube'
import { getFocalPoint } from '@/lib/focalPoint'
import { HomeShowcase } from '@/components/HomeShowcase'

async function ConteudoHome() {
  const [
    config,
    ultimoVideoHorizontal,
    ultimoEnsaio,
    ultimaSonora,
    ultimoDesign,
    totalVideos,
    totalTextos,
    totalSonoras,
    totalEnsaios,
    totalDesign,
  ] = await Promise.all([
    client.fetch(`*[_type == "configuracoes"][0]{
      fotoPerfil,
      sobreMim,
      etiquetas,
      videoDestaqueUrl,
      videoDestaqueTitulo,
      videoDestaqueMeta,
      videoDestaqueCapa,
      capaAudiovisual,
      capaTextos,
      capaSonoras,
      capaFotografia,
      capaDesign
    }`),
    client.fetch(
      `*[_type == "video" && formato != "vertical"] | order(_createdAt desc)[0]{ capa, youtubeUrl }`
    ),
    client.fetch(`*[_type == "ensaio"] | order(_createdAt desc)[0]{ capa }`),
    client.fetch(`*[_type == "sonora"] | order(_createdAt desc)[0]{ capa }`),
    client.fetch(`*[_type == "design"] | order(_createdAt desc)[0]{ capa }`),
    client.fetch(`count(*[_type == "video"])`),
    client.fetch(`count(*[_type == "texto"])`),
    client.fetch(`count(*[_type == "sonora"])`),
    client.fetch(`count(*[_type == "ensaio"])`),
    client.fetch(`count(*[_type == "design"])`),
  ])

  const sobre = {
    fotoUrl: config?.fotoPerfil
      ? urlFor(config.fotoPerfil).width(1400).auto('format').url()
      : null,
    fotoPos: getFocalPoint(config?.fotoPerfil, '50% 50%'),
    texto:
      config?.sobreMim ||
      'Preencha seu texto "Sobre mim" em Configurações do Site no painel /studio.',
    etiquetas:
      config?.etiquetas?.length > 0
        ? config.etiquetas
        : ['Jornalista', 'Audiovisual', 'Fotografia'],
  }

  const destaque = {
    titulo: config?.videoDestaqueTitulo || 'Destaque',
    meta: config?.videoDestaqueMeta || '',
    youtubeId: getYouTubeId(config?.videoDestaqueUrl),
    capaUrl: config?.videoDestaqueCapa
      ? urlFor(config.videoDestaqueCapa).width(1600).auto('format').url()
      : getYouTubeThumbnail(config?.videoDestaqueUrl),
    capaPos: getFocalPoint(config?.videoDestaqueCapa),
  }

  const imagemAudiovisual = config?.capaAudiovisual || ultimoVideoHorizontal?.capa
  const capaAudiovisual = imagemAudiovisual
    ? urlFor(imagemAudiovisual).width(1000).height(1000).fit('crop').auto('format').url()
    : getYouTubeThumbnail(ultimoVideoHorizontal?.youtubeUrl)

  const capaTextos = config?.capaTextos
    ? urlFor(config.capaTextos).width(1000).height(1000).fit('crop').auto('format').url()
    : null

  const imagemSonoras = config?.capaSonoras || ultimaSonora?.capa
  const capaSonoras = imagemSonoras
    ? urlFor(imagemSonoras).width(1000).height(1000).fit('crop').auto('format').url()
    : null

  const imagemFotografia = config?.capaFotografia || ultimoEnsaio?.capa
  const capaFotografia = imagemFotografia
    ? urlFor(imagemFotografia).width(1200).height(900).fit('crop').auto('format').url()
    : null

  const imagemDesign = config?.capaDesign || ultimoDesign?.capa
  const capaDesign = imagemDesign
    ? urlFor(imagemDesign).width(1200).height(900).fit('crop').auto('format').url()
    : null

  return (
    <HomeShowcase
      sobre={sobre}
      destaque={destaque}
      portas={{
        capaAudiovisual,
        posAudiovisual: getFocalPoint(imagemAudiovisual),
        capaTextos,
        posTextos: getFocalPoint(config?.capaTextos),
        capaSonoras,
        posSonoras: getFocalPoint(imagemSonoras),
        capaFotografia,
        posFotografia: getFocalPoint(imagemFotografia),
        capaDesign,
        posDesign: getFocalPoint(imagemDesign),
        totalVideos: totalVideos || 0,
        totalTextos: totalTextos || 0,
        totalSonoras: totalSonoras || 0,
        totalEnsaios: totalEnsaios || 0,
        totalDesign: totalDesign || 0,
      }}
    />
  )
}

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-8 sm:py-12">
      <Suspense fallback={<p className="text-xs uppercase tracking-widest text-neutral-400">Carregando...</p>}>
        <ConteudoHome />
      </Suspense>
    </main>
  )
}