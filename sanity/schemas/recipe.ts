import {defineField, defineType} from 'sanity'

export default defineType({
  type: 'document',
  name: 'recipe',
  title: 'Recipes',
  description: '',
  fields: [
    defineField({
      type: 'string',
      name: 'title',
      title: 'Title',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      //slug
      type: 'slug',
      name: 'slug',
      title: 'Slug',
      validation: (Rule) => Rule.required(),
      options: {
        source: 'title',
      },
    }),
    defineField({
      type: 'image',
      name: 'image',
      title: 'Image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      type: 'array',
      name: 'description',
      title: 'Description',
      of: [{type: 'block', name: 'block'}],
    }),
    defineField({
      type: 'text',
      name: 'intro',
      title: 'Intro',
      description: 'One or two sentences shown under the title and used for Google. No emojis or hashtags.',
      rows: 3,
      validation: (Rule) => Rule.max(300),
    }),
    defineField({
      type: 'number',
      name: 'prepTime',
      title: 'Preparation time (minutes)',
      validation: (Rule) => Rule.min(1).integer(),
    }),
    defineField({
      type: 'number',
      name: 'servings',
      title: 'Servings',
      validation: (Rule) => Rule.min(1).integer(),
    }),
    defineField({
      type: 'array',
      name: 'steps',
      title: 'Steps',
      description: 'One step per item, in order. Shown as a numbered list and sent to Google as recipe instructions.',
      of: [{type: 'text', rows: 2}],
    }),
    defineField({
      name: 'videoUrl',
      title: 'Video URL',
      type: 'url',
    }),
    defineField({
      name: 'ingredients',
      title: 'Ingredients',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              title: 'Ingredient',
              name: 'ingredient',
              type: 'reference',
              to: [{type: 'ingredient'}],
            },
            {
              name: 'number',
              title: 'Number',
              type: 'string',
              fieldset: 'amounts',
            },
            {
              name: 'unit',
              title: 'Unit',
              type: 'string',
              options: {
                list: ['gramos', 'taza', 'cucharadita', 'tsp.'],
              },
              fieldset: 'amounts',
            },
          ],
          preview: {
            select: {
              title: 'ingredient.name',
              name: 'ingredient.name',
              media: 'ingredient.image',
              fraction: 'number',
              unit: 'unit',
            },
            prepare({title, media, fraction = '(No fraction set)', unit = '(No unit set)'}) {
              return {
                title,
                subtitle: `${fraction} ${unit}`,
                media,
              }
            },
          },
          fieldsets: [
            {
              name: 'amounts',
              title: 'Amounts',
              // options: {collapsible: true, collapsed: true},
              options: {columns: 2},
            },
          ],
        },
      ],
    }),
  ],
  preview: {select: {title: 'title', media: 'image'}},
})
