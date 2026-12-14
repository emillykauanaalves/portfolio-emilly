import { defineField, defineType } from 'sanity'

export const design = defineType({
  name: 'design',
  title: 'Design',
  type: 'document',
  fields: [
    defineField({
      name: 'titulo',
      title: 'Título do projeto / peça',
      type: 'string',
      validation: (Rule) => Rule.required().error('Digite um título para o projeto.'),
    }),
    defineField({
      name: 'ordem',
      title: 'Ordem de exibição (opcional)',
      description: 'Números menores aparecem primeiro (1, 2, 3...). Se deixar vazio, ordena por ano.',
      type: 'number',
    }),
    defineField({
      name: 'categoria',
      title: 'Categoria / Formato',
      type: 'string',
      options: {
        list: [
          { title: 'Carrossel', value: 'Carrossel' },
          { title: 'Infográfico', value: 'Infográfico' },
          { title: 'Banner', value: 'Banner' },
          { title: 'Social Media', value: 'Social Media' },
          { title: 'Motion / Vídeo', value: 'Motion / Vídeo' },
          { title: 'Convite', value: 'Convite' },
          { title: 'Diagramação', value: 'Diagramação' },
          { title: 'Identidade Visual', value: 'Identidade Visual' },
          { title: 'Outro', value: 'Outro' },
        ],
      },
      validation: (Rule) => Rule.required().error('Escolha uma categoria.'),
    }),
    defineField({
      name: 'premio',
      title: 'Prêmio / Reconhecimento (opcional)',
      description: 'Ex: Prêmio Highlight 2024 — Melhor Produção Gráfica Jornalística',
      type: 'string',
    }),
    defineField({
      name: 'ano',
      title: 'Ano',
      type: 'number',
      initialValue: () => new Date().getFullYear(),
    }),
    defineField({
      name: 'descricao',
      title: 'Descrição (opcional)',
      description: 'Breve contexto do projeto (aparece ao abrir a peça no modal).',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'linkExterno',
      title: 'Link do Instagram ou publicação original (opcional)',
      description: 'Se preencher, aparece um botão "Ver no Instagram ↗" dentro do modal.',
      type: 'url',
    }),
    defineField({
      name: 'capa',
      title: 'Imagem principal (capa / slide 1)',
      description: 'Aparece na grade da página de Design e entra como o 1º slide em carrosséis.',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required().error('Envie a imagem principal.'),
    }),
    defineField({
      name: 'galeria',
      title: 'Demais slides do carrossel (opcional)',
      description: 'Para carrosséis, suba aqui do slide 2 em diante na ordem desejada.',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            {
              name: 'legenda',
              title: 'Legenda (opcional)',
              type: 'string',
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'arquivoVideo',
      title: 'Vídeo curto em MP4 (opcional)',
      description: 'Use para peças animadas (ex: baixadas do Canva). Se enviado, toca o vídeo ao abrir o modal.',
      type: 'file',
      options: {
        accept: 'video/mp4,video/webm,.mp4',
      },
    }),
  ],
  preview: {
    select: {
      title: 'titulo',
      categoria: 'categoria',
      ano: 'ano',
      premio: 'premio',
      media: 'capa',
    },
    prepare({ title, categoria, ano, premio, media }) {
      return {
        title,
        subtitle: [categoria, ano, premio ? '★ Premiado' : null]
          .filter(Boolean)
          .join(' · '),
        media,
      }
    },
  },
})