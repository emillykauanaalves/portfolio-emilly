import { defineField, defineType } from 'sanity'

export const video = defineType({
  name: 'video',
  title: 'Audiovisual (Vídeos)',
  type: 'document',
  fields: [
    defineField({
      name: 'titulo',
      title: 'Título do projeto',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'ordem',
      title: 'Ordem de exibição (opcional)',
      description: 'Quanto menor o número, mais no topo aparece (ex: 1, 2, 3). Se deixar vazio, fica por ordem de ano.',
      type: 'number',
    }),
    defineField({
      name: 'youtubeUrl',
      title: 'Link do vídeo (YouTube ou Instagram)',
      description: 'Aceita vídeo normal do YouTube, Short ou link de Reel/post do Instagram.',
      type: 'url',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'ano',
      title: 'Ano',
      type: 'number',
      initialValue: 2026,
    }),
    defineField({
      name: 'premio',
      title: 'Prêmio / Reconhecimento (opcional)',
      description: 'Ex: Prêmio Highlight 2024 — Melhor Produção Audiovisual',
      type: 'string',
    }),
    defineField({
      name: 'duracao',
      title: 'Duração / Minutagem (opcional)',
      description: 'Ex: 12 min, 4 min ou 03:45',
      type: 'string',
    }),
    defineField({
      name: 'formato',
      title: 'Formato do vídeo',
      type: 'string',
      options: {
        list: [
          { title: 'Horizontal (16:9)', value: 'horizontal' },
          { title: 'Vertical (Reels / Shorts)', value: 'vertical' },
        ],
        layout: 'radio',
      },
      initialValue: 'horizontal',
    }),
    defineField({
      name: 'modoExibicao',
      title: 'Como abrir ao clicar?',
      type: 'string',
      options: {
        list: [
          { title: 'Página dedicada (com sinopse, ficha técnica e frames)', value: 'pagina' },
          { title: 'Modal (abre na mesma tela com fundo escuro)', value: 'modal' },
        ],
        layout: 'radio',
      },
      initialValue: 'pagina',
    }),
    defineField({
      name: 'categoria',
      title: 'Tipo de projeto (preparado para o futuro)',
      type: 'string',
      options: {
        list: [
          { title: 'Autoral', value: 'autoral' },
          { title: 'Comercial', value: 'comercial' },
        ],
        layout: 'radio',
      },
      initialValue: 'autoral',
    }),
    defineField({
      name: 'slug',
      title: 'Endereço da página (clique em Generate)',
      type: 'slug',
      options: { source: 'titulo', maxLength: 96 },
      // Só aparece se o vídeo abrir em Página dedicada
      hidden: ({ document }) => document?.modoExibicao === 'modal',
    }),
    defineField({
      name: 'capa',
      title: 'Imagem de capa (obrigatória para Instagram)',
      description: 'No YouTube a capa vem sozinha. Para vídeos do Instagram, suba um print/frame bonito aqui.',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'sinopse',
      title: 'Sinopse / Texto de contexto',
      type: 'text',
      rows: 4,
      hidden: ({ document }) => document?.modoExibicao === 'modal',
    }),
    defineField({
      name: 'fichaTecnica',
      title: 'Ficha técnica / Créditos',
      description: 'Ex: Reportagem, direção e edição: Emilly Kauana Alves',
      type: 'text',
      rows: 3,
      hidden: ({ document }) => document?.modoExibicao === 'modal',
    }),
    defineField({
      name: 'galeria',
      title: 'Frames ou fotos de bastidores (opcional)',
      type: 'array',
      hidden: ({ document }) => document?.modoExibicao === 'modal',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({ name: 'legenda', title: 'Legenda (opcional)', type: 'string' }),
          ],
        },
      ],
    }),
  ],
})