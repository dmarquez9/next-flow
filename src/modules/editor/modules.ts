import { JSONContent } from '@tiptap/react'
import { Heading, LucideIcon, SquareDashed } from 'lucide-react'

import { getClassForLevel } from '@/components/extensions/Heading'
import { BLOCK_NODE } from '@/lib/constants'
import { defaultHeadingLevel } from '@/lib/editor'

export type EditorModule = {
  id: string
  name: string
  description: string
  icon: LucideIcon
  // What gets inserted in the editor
  content: JSONContent
}

// The modules offered in the "Add module" dialog
export const editorModules: EditorModule[] = [
  {
    id: 'block',
    name: 'Block',
    description: 'Groups several elements together, like a <div>.',
    icon: SquareDashed,
    content: { type: BLOCK_NODE, content: [{ type: 'paragraph' }] },
  },
  {
    id: 'heading',
    name: 'Heading',
    description: 'A title. Pick its level, H1 to H6, in the style panel.',
    icon: Heading,
    content: {
      type: 'heading',
      attrs: {
        level: defaultHeadingLevel,
        // The public page only gets the classes saved in the node
        class: getClassForLevel('', String(defaultHeadingLevel)),
      },
    },
  },
]
