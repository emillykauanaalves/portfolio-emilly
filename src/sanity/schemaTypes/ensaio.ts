import { defineField, defineType } from 'sanity'

export const ensaio = defineType({
  name: 'ensaio',
  title: 'Fotografia (Ensaios)',
  type: 'document',
  fields: [
    defineField({
      name: 'titulo',
      title: 'Título do ensaio',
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
      name: 'slug',
      title: 'Endereço da página (clique em Generate)',
      type: 'slug',
      options: { source: 'titulo', maxLength: 96 },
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
      description: 'Ex: Prêmio Highlight 2024 — Melhor Ensaio Fotográfico',
      type: 'string',
    }),
    defineField({
      name: 'categoria',
      title: 'Tipo de ensaio (preparado para o futuro)',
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
      name: 'capa',
      title: 'Foto de capa do ensaio',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'texto',
      title: 'Texto introdutório (opcional)',
      type: 'text',
      rows: 5,
    }),
    defineField({
      name: 'fotos',
      title: 'Galeria de fotos',
      description: 'Você pode arrastar várias fotos de uma vez aqui.',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'legenda',
              title: 'Legenda individual (opcional)',
              type: 'string',
            }),
          ],
        },
      ],
    }),
  ],
})