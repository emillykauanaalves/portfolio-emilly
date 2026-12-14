import type { StructureResolver } from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Portfólio Emilly')
    .items([
      S.listItem()
        .title('Audiovisual (Vídeos)')
        .child(
          S.list()
            .title('Audiovisual')
            .items([
              S.listItem()
                .title('Horizontal')
                .child(
                  S.documentList()
                    .title('Horizontal')
                    .schemaType('video')
                    .filter('_type == "video" && formato != "vertical"')
                    .defaultOrdering([
                      { field: 'ordem', direction: 'asc' },
                      { field: 'ano', direction: 'desc' },
                    ])
                ),
              S.listItem()
                .title('Vertical')
                .child(
                  S.documentList()
                    .title('Vertical')
                    .schemaType('video')
                    .filter('_type == "video" && formato == "vertical"')
                    .defaultOrdering([
                      { field: 'ordem', direction: 'asc' },
                      { field: 'ano', direction: 'desc' },
                    ])
                ),
            ])
        ),
      S.listItem()
        .title('Reportagens')
        .child(
          S.list()
            .title('Reportagens')
            .items([
              S.documentTypeListItem('texto').title('Textuais'),
              S.documentTypeListItem('sonora').title('Sonoras'),
            ])
        ),
      S.documentTypeListItem('ensaio').title('Fotografia (Ensaios)'),
      S.documentTypeListItem('design').title('Design'),
      S.divider(),
      S.documentTypeListItem('configuracoes').title('Configurações do Site'),
    ])