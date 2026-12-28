import type { Block } from 'payload'
import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

export const CollapsibleSection: Block = {
  slug: 'collapsibleSection',
  labels: {
    singular: 'Collapsible Section',
    plural: 'Collapsible Sections',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Section Title',
      required: true,
    },
    {
      name: 'initialState',
      type: 'select',
      defaultValue: 'collapsed',
      options: [
        { label: 'Collapsed', value: 'collapsed' },
        { label: 'Expanded', value: 'expanded' },
      ],
      label: 'Initial State',
    },
    {
      name: 'displayMode',
      type: 'select',
      defaultValue: 'titleOnly',
      options: [
        { label: 'Title Only', value: 'titleOnly' },
        { label: 'Title + Preview Text', value: 'titleWithPreview' },
      ],
      label: 'Display Mode When Collapsed',
    },
    {
      name: 'previewText',
      type: 'textarea',
      label: 'Preview Text',
      admin: {
        description: 'Brief text to show when collapsed (if Title + Preview Text is selected)',
        condition: (_, siblingData) => siblingData?.displayMode === 'titleWithPreview',
      },
    },
    {
      name: 'content',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            HeadingFeature({ enabledHeadingSizes: ['h3', 'h4', 'h5'] }),
            FixedToolbarFeature(),
            InlineToolbarFeature(),
          ]
        },
      }),
      label: 'Content',
      required: true,
    },
    {
      name: 'style',
      type: 'select',
      defaultValue: 'default',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'Minimal', value: 'minimal' },
        { label: 'Bordered', value: 'bordered' },
        { label: 'Shadowed', value: 'shadowed' },
      ],
      label: 'Style',
    },
  ],
  interfaceName: 'CollapsibleSectionBlock',
}
