import { defineType, defineField } from 'sanity'


// ---------------------
// Product Schema
// ---------------------

export const product = defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Product Name',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      description: 'add a short description of the product',
      validation: (Rule)=>
        Rule.max(200).warning('description is too long, limit to 200 characters ')
    }),
    defineField({
      name: 'image',
      title: 'Product Image',
      type: 'image',
      options: { hotspot: true },
    }),
      defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'For the Pro', value: 'pro' },
          { title: 'For the Enthusiast', value: 'enthusiast' },
        ],
        layout: 'radio',
      },
      validation: Rule => Rule.required(),
    }),
  ],
})


// ---------------------
// Shop Settings Schema
// ---------------------

// export const shopSettings = defineType({
//    name: "shopSettings",
//   title: "Shop Settings",
//   type: "document",
//   fields: [
//     defineField({
//       name: "title",
//       title: "Shop Title",
//       type: "string",
//     }),
//   ],
// })