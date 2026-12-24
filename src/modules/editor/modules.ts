import { JSONContent } from '@tiptap/react'
import { LucideIcon, SquareDashed } from 'lucide-react'

import { BLOCK_NODE } from '@/lib/constants'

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
]
