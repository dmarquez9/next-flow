import { Attrs, Node as ProseMirrorNode } from '@tiptap/pm/model'
import { EditorState, NodeSelection, Selection } from '@tiptap/pm/state'
import { EditorView } from '@tiptap/pm/view'
import { Editor, JSONContent } from '@tiptap/react'

import extensions from '@/components/extensions'

import { TwClassType, updateTwClass } from './twClassToggle'
import { cn } from './utils'

export const defaultHeadingLevel = 1

const isNodeSelected = (view: EditorView) =>
  view.state.selection instanceof NodeSelection

export const editorConfig = {
  immediatelyRender: false,
  // Tiptap v3 turned this off by default; the toolbars and layer list read
  // editor state while rendering, so they need it
  shouldRerenderOnTransaction: true,
  extensions,
  editorProps: {
    attributes: {
      class:
        'prose prose-sm sm:prose-base lg:prose-lg xl:prose-2xl focus:outline-none',
    },
    // Typing with a whole node selected, such as a Block picked in the layer
    // list, would replace it and everything inside
    handleKeyPress: isNodeSelected,
    handleDOMEvents: {
      // Text that arrives without a key press, such as dictation
      beforeinput: (view: EditorView, event: InputEvent) => {
        if (event.inputType !== 'insertText' || !isNodeSelected(view)) {
          return false
        }
        event.preventDefault()
        return true
      },
    },
  },
}

export type CurrentNode = {
  node: ProseMirrorNode
  // Position right before the node, or null for the document itself
  pos: number | null
}

/**
 * The node the style panel works on: the selected one (such as a Block picked
 * in the layer list), or else the one holding the cursor.
 */
export const getCurrentNode = ({ selection }: EditorState): CurrentNode => {
  if (selection instanceof NodeSelection) {
    return { node: selection.node, pos: selection.from }
  }

  const { $from } = selection
  return { node: $from.parent, pos: $from.depth ? $from.before() : null }
}

const updateNodeAttr = (editor: Editor, attrs: Attrs) => {
  const { selection } = editor.state

  if (!(selection instanceof NodeSelection)) {
    const { node } = getCurrentNode(editor.state)
    editor.chain().focus().updateAttributes(node.type.name, attrs).run()
    return
  }

  // updateAttributes would also change nested nodes of the same type, and
  // replacing the node would lose the selection
  editor
    .chain()
    .focus()
    .command(({ tr }) => {
      Object.entries(attrs).forEach(([name, value]) =>
        tr.setNodeAttribute(selection.from, name, value)
      )
      return true
    })
    .run()
}

const toggleClass = (editor: Editor, className: string) => {
  const currentClass: string = getCurrentNode(editor.state).node.attrs.class || ''
  const hasClass = currentClass.includes(className)

  const newClass = hasClass
    ? currentClass.replace(className, '').trim()
    : `${currentClass} ${className}`.trim()

  updateNodeAttr(editor, { class: cn(newClass) })
}

const changeNodeType = (editor: Editor, type: string, attrs: Attrs = {}) => {
  let nodeAttrs = attrs
  if (type === 'heading' && !attrs.level) {
    nodeAttrs = { ...nodeAttrs, level: defaultHeadingLevel }
  }
  editor.chain().focus().setNode(type, nodeAttrs).run()
}

const toggleTwClass = (
  editor: Editor,
  type: TwClassType,
  value: string | null,
) => {
  const { node } = getCurrentNode(editor.state)

  updateNodeAttr(editor, {
    class: updateTwClass(node.attrs.class, type, value ?? undefined),
  })
}

// Makes the node at `pos` the current one
const selectNode = (editor: Editor, pos: number) => {
  const node = editor.state.doc.nodeAt(pos)
  if (!node) return

  // Text nodes get the cursor at the end, so they can be edited right away
  if (node.isTextblock) {
    editor.chain().setTextSelection(pos + node.nodeSize - 1).focus().run()
    return
  }

  editor.chain().setNodeSelection(pos).focus().run()
}

// Inserts a module after the current node, or in its place if it is an empty
// paragraph, and moves the cursor into it
const insertModule = (editor: Editor, content: JSONContent) => {
  editor.commands.command(({ state, tr }) => {
    const newNode = state.schema.nodeFromJSON(content)
    const { node, pos } = getCurrentNode(state)

    let from = tr.selection.to
    let to = from

    if (pos !== null) {
      const $pos = tr.doc.resolve(pos)
      const index = $pos.index()
      const isEmptyParagraph =
        node.type.name === 'paragraph' && !node.childCount && !node.attrs.class

      to = pos + node.nodeSize
      from =
        isEmptyParagraph &&
        $pos.parent.canReplaceWith(index, index + 1, newNode.type)
          ? pos
          : to
    }

    // Some parents, such as lists, don't accept any node: go up until one does
    if (from === to) {
      let $to = tr.doc.resolve(to)
      while (
        $to.depth &&
        !$to.parent.canReplaceWith($to.index(), $to.index(), newNode.type)
      ) {
        $to = tr.doc.resolve($to.after())
      }
      from = to = $to.pos
    }

    tr.replaceWith(from, to, newNode)
    tr.setSelection(Selection.near(tr.doc.resolve(from + 1))).scrollIntoView()
    return true
  })
}

export const editorUtils = {
  toggleClass,
  updateNodeAttr,
  changeNodeType,
  toggleTwClass,
  selectNode,
  insertModule,
}
