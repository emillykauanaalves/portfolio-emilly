import { defineField, defineType } from 'sanity'

export const texto = defineType({
  name: 'texto',
  title: 'Textos & Redação',
  type: 'document',
  fields: [
    defineField({
      name: 'titulo',
      title: 'Título da matéria',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'tipo',
      title: 'Categoria do texto',
      description: 'Separa reportagens editoriais de matérias institucionais (ex: TRE-PR).',
      type: 'string',
      options: {
        list: [
          { title: 'Reportagens (Editorial)', value: 'editorial' },
          { title: 'Institucional', value: 'institucional' },
        ],
        layout: 'radio',
      },
      initialValue: 'editorial',
    }),
    defineField({
      name: 'ordem',
      title: 'Ordem de exibição (opcional)',
      description: 'Quanto menor o número, mais no topo aparece (ex: 1, 2, 3). Se deixar vazio, fica por ordem de ano.',
      type: 'number',
    }),
    defineField({
      name: 'capa',
      title: 'Miniatura da matéria (opcional)',
      description: 'Foto de capa da reportagem. Use o ícone de corte para ajustar o ponto focal.',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'veiculo',
      title: 'Veículo / Projeto',
      type: 'string',
      initialValue: 'Olhar de Sabiá',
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
      description: 'Ex: Prêmio Highlight 2024 — Melhor Reportagem',
      type: 'string',
    }),
    defineField({
      name: 'resumo',
      title: 'Resumo (1 a 2 linhas)',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'linkExterno',
      title: 'Link da matéria publicada',
      type: 'url',
      validation: (Rule) => Rule.required(),
    }),
  ],
})