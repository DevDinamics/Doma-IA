import {defineField, defineType} from 'sanity'

export const postType = defineType({
  name: 'post',
  title: 'Artículos del Blog',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Título del Artículo',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: {source: 'title'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Categoría',
      type: 'string',
      description: 'Ej: Inteligencia Artificial, Tendencias, Casos de Éxito',
    }),
    defineField({
      name: 'industry',
      title: 'Industria',
      type: 'string',
      description: 'Ej: Retail, Banca, Hospitalidad',
    }),
    defineField({
      name: 'date',
      title: 'Fecha de publicación',
      type: 'string',
      description: 'Ej: 28 Dic, 2026',
    }),
    defineField({
      name: 'readTime',
      title: 'Tiempo de lectura',
      type: 'string',
      description: 'Ej: 5 min de lectura',
    }),
    defineField({
      name: 'excerpt',
      title: 'Resumen (Excerpt)',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'image',
      title: 'Imagen de Portada',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'imageAlt',
      title: 'Texto alternativo de portada (SEO)',
      type: 'string',
    }),
    defineField({
      name: 'content',
      title: 'Contenido del Artículo',
      type: 'array',
      of: [
        {type: 'block'},
        {type: 'image', options: {hotspot: true}},
        {type: 'table'},
        {type: 'chartBlock'},
      ],
    }),
  ],
})