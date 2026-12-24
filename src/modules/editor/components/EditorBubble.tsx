'use client'
import { isTextSelection } from '@tiptap/react'
import { BubbleMenu, BubbleMenuProps } from '@tiptap/react/menus'
import { Bold, Italic, Underline } from 'lucide-react'

import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

import { useEditorPage } from '../context/useEditorPage'

// Tiptap's default, minus whole nodes: it would open over a selected Block
const shouldShow: BubbleMenuProps['shouldShow'] = ({
  editor,
  element,
  from,
  state,
  to,
  view,
}) =>
  isTextSelection(state.selection) &&
  state.doc.textBetween(from, to).length > 0 &&
  editor.isEditable &&
  (view.hasFocus() || element.contains(document.activeElement))

export default function EditorBubble() {
  const { editor } = useEditorPage()

  return (
    <BubbleMenu editor={editor} shouldShow={shouldShow}>
      <div className="bg-white dark:bg-black rounded-lg shadow-sm p-1">
        <ToggleGroup
          type="multiple"
          size="sm"
          value={[
            editor.isActive('bold') ? 'bold' : '',
            editor.isActive('italic') ? 'italic' : '',
            editor.isActive('strike') ? 'strikethrough' : '',
          ].filter(Boolean)}
        >
          <ToggleGroupItem
            value="bold"
            aria-label="Toggle bold"
            onClick={() => editor.chain().focus().toggleBold().run()}
          >
            <Bold className="h-4 w-4" />
          </ToggleGroupItem>
          <ToggleGroupItem
            value="italic"
            aria-label="Toggle italic"
            onClick={() => editor.chain().focus().toggleItalic().run()}
          >
            <Italic className="h-4 w-4" />
          </ToggleGroupItem>
          <ToggleGroupItem
            value="strikethrough"
            aria-label="Toggle strikethrough"
            onClick={() => editor.chain().focus().toggleStrike().run()}
          >
            <Underline className="h-4 w-4" />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>
    </BubbleMenu>
  )
}
