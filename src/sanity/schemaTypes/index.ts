import { type SchemaTypeDefinition } from 'sanity'
import  {product}  from './products'
import { hero } from './texts'


export const schema: { types: SchemaTypeDefinition[] } = {
  types: [product, hero, ],
}
