import { type SchemaTypeDefinition } from 'sanity'
import { video } from './video'
import { ensaio } from './ensaio'
import { texto } from './texto'
import { sonora } from './sonora'
import { design } from './design'
import { configuracoes } from './configuracoes'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [video, texto, sonora, ensaio, design, configuracoes],
}