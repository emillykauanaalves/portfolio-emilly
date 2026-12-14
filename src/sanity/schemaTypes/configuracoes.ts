import { defineField, defineType } from 'sanity'

export const configuracoes = defineType({
  name: 'configuracoes',
  title: 'Configurações do Site',
  type: 'document',
  fields: [
    // --- APRESENTAÇÃO (TOPO DA HOME) ---
    defineField({
      name: 'fotoPerfil',
      title: 'Foto de perfil (Abertura da Home)',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'sobreMim',
      title: 'Texto "Sobre mim"',
      type: 'text',
      rows: 5,
    }),
    defineField({
      name: 'etiquetas',
      title: 'Etiquetas rápidas (opcional)',
      description: 'Ex: Jornalista, Audiovisual, Fotografia. Se deixar vazio, o site usa um padrão.',
      type: 'array',
      of: [{ type: 'string' }],
    }),

    // --- VÍDEO DE DESTAQUE ---
    defineField({
      name: 'videoDestaqueUrl',
      title: 'Vídeo principal da Home (Showreel ou Destaque)',
      type: 'url',
    }),
    defineField({
      name: 'videoDestaqueTitulo',
      title: 'Título do vídeo principal',
      description: 'Ex: "Showreel 2026" ou nome do documentário',
      type: 'string',
    }),
    defineField({
      name: 'videoDestaqueMeta',
      title: 'Dados do vídeo principal (formato · duração · ano)',
      description: 'Ex: Documentário · 12 min · 2026',
      type: 'string',
    }),
    defineField({
      name: 'videoDestaqueCapa',
      title: 'Capa personalizada do vídeo principal (recomendado)',
      description: 'Suba um frame bonito do vídeo para não depender da capa padrão do YouTube.',
      type: 'image',
      options: { hotspot: true },
    }),

    // --- PORTAS DE ENTRADA (CAPAS DA HOME E REPORTAGENS) ---
    defineField({
      name: 'capaAudiovisual',
      title: 'Capa do card "Audiovisual" na Home (opcional)',
      description: 'Se deixar vazio, usa automaticamente o vídeo horizontal mais recente.',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'capaTextos',
      title: 'Capa do card "Textos" (Home e Reportagens)',
      description: 'Se deixar vazio, usa a capa da matéria mais recente.',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'capaSonoras',
      title: 'Capa do card "Sonoras" (Home e Reportagens)',
      description: 'Se deixar vazio, usa a capa da reportagem sonora mais recente.',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'capaFotografia',
      title: 'Capa do card "Fotografia" na Home (opcional)',
      description: 'Se deixar vazio, usa automaticamente a capa do ensaio mais recente.',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'capaDesign',
      title: 'Capa do card "Design" na Home (opcional)',
      description: 'Se deixar vazio, usa automaticamente a capa do projeto de design mais recente.',
      type: 'image',
      options: { hotspot: true },
    }),

    // --- CONTATO E ARQUIVOS ---
    defineField({ name: 'email', title: 'E-mail de contato', type: 'string' }),
    defineField({ name: 'whatsapp', title: 'Link ou número do WhatsApp', type: 'string' }),
    defineField({ name: 'instagram', title: 'Link do Instagram', type: 'url' }),
    defineField({ name: 'linkedin', title: 'Link do LinkedIn', type: 'url' }),
    defineField({
      name: 'curriculoPdf',
      title: 'Currículo em PDF (guardado para uso futuro)',
      type: 'file',
      options: { accept: '.pdf' },
    }),
  ],
})