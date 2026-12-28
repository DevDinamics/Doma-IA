import {defineField, defineType} from 'sanity'

export const chartBlock = defineType({
  name: 'chartBlock',
  title: 'Gráfico Interactivo',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Título del gráfico',
      type: 'string',
    }),
    defineField({
      name: 'chartType',
      title: 'Tipo de gráfico',
      type: 'string',
      options: {
        list: [
          {title: 'Barras', value: 'bar'},
          {title: 'Líneas', value: 'line'},
        ],
        layout: 'radio',
      },
      initialValue: 'bar',
    }),
    defineField({
      name: 'data',
      title: 'Datos del gráfico',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({name: 'label', title: 'Etiqueta (Ej: Enero, Retail)', type: 'string'}),
            defineField({name: 'value', title: 'Valor numérico', type: 'number'}),
          ],
          preview: {
            select: {title: 'label', subtitle: 'value'},
          },
        },
      ],
    }),
  ],
})