import { defineField, defineType } from 'sanity'

export const sonora = defineType({
  name: 'sonora',
  title: 'Reportagens Sonoras',
  type: 'document',
  fields: [
    defineField({
      name: 'titulo',
      title: 'Título da reportagem',
      type: 'string',
      validation: (Rule) => Rule.required().error('Digite um título para a reportagem.'),
    }),
    defineField({
      name: 'ordem',
      title: 'Ordem de exibição (opcional)',
      description: 'Números menores aparecem primeiro (1, 2, 3...). Se deixar vazio, ordena por ano.',
      type: 'number',
    }),
    defineField({
      name: 'arquivoAudio',
      title: 'Arquivo de áudio (MP3)',
      description: 'Suba o arquivo .mp3 aqui. Se for usar um link do Spotify abaixo, pode deixar vazio.',
      type: 'file',
      options: {
        accept: 'audio/*,.mp3',
      },
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const doc = context.document as { spotifyUrl?: string } | undefined
          if (!value && !doc?.spotifyUrl) {
            return 'Envie um arquivo MP3 ou cole um link do Spotify.'
          }
          return true
        }),
    }),
    defineField({
      name: 'spotifyUrl',
      title: 'Link do Spotify (opcional)',
      description: 'Cole o link do episódio ou podcast no Spotify (ex: https://open.spotify.com/episode/...).',
      type: 'url',
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const doc = context.document as { arquivoAudio?: unknown } | undefined
          if (!value && !doc?.arquivoAudio) {
            return 'Envie um arquivo MP3 ou cole um link do Spotify.'
          }
          return true
        }),
    }),
    defineField({
      name: 'veiculo',
      title: 'Veículo ou programa (opcional)',
      description: 'Ex: Rádio CBN, Podcast Universitário, Olhar de Sabiá',
      type: 'string',
    }),
    defineField({
      name: 'ano',
      title: 'Ano',
      type: 'number',
      initialValue: () => new Date().getFullYear(),
    }),
    defineField({
      name: 'premio',
      title: 'Prêmio / Reconhecimento (opcional)',
      description: 'Ex: Prêmio Highlight 2024 — Melhor Reportagem',
      type: 'string',
    }),
    defineField({
      name: 'resumo',
      title: 'Resumo / Descrição (opcional)',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'capa',
      title: 'Imagem de capa (opcional)',
      description: 'Aparece ao lado do player. Para links do Spotify, pode deixar vazio se preferir usar só a capa que já vem no player.',
      type: 'image',
      options: { hotspot: true },
    }),
  ],
  preview: {
    select: {
      title: 'titulo',
      veiculo: 'veiculo',
      ano: 'ano',
      media: 'capa',
    },
    prepare({ title, veiculo, ano, media }) {
      return {
        title,
        subtitle: [veiculo, ano].filter(Boolean).join(' · '),
        media,
      }
    },
  },
})