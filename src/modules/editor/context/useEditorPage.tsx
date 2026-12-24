'use client'

import { createContext, useContext, useEffect, useRef } from 'react'

import { Attrs } from '@tiptap/pm/model'
import { useEditor as useTipTapEditor, Editor, JSONContent } from '@tiptap/react'

import { editorConfig, editorUtils } from '@/lib/editor'
import { TwClassType } from '@/lib/twClassToggle'

import { usePage } from './usePage'

interface EditorPageContextType {
  editor: Editor
  toggleClass: (className: string) => void
  toggleTwClass: (type: TwClassType, value: string | null) => void
  updateNodeAttr: (attrs: Attrs) => void
  changeNodeType: (type: string, attrs?: Attrs) => void
  selectNode: (pos: number) => void
  insertModule: (content: JSONContent) => void
}

const EditorPageContext = createContext<EditorPageContextType | undefined>(
  undefined
)

export const EditorPageProvider = ({
  children,
}: {
  children: React.ReactNode
}) => {
  const { initialContent } = usePage()
  const isInitialRender = useRef<boolean>(true)

  const editor = useTipTapEditor({
    ...editorConfig,
    content: initialContent,
  })

  useEffect(() => {
    if (isInitialRender.current) {
      isInitialRender.current = false
      return
    }

    if (editor && !editor.isDestroyed) {
      editor.commands.setContent(initialContent)
    }
  }, [editor, initialContent])

  if (!editor) {
    return null
  }

  const toggleClass = (className: string) =>
    editorUtils.toggleClass(editor, className)

  const toggleTwClass = (type: TwClassType, value: string | null) =>
    editorUtils.toggleTwClass(editor, type, value)

  const updateNodeAttr = (attrs: Attrs) =>
    editorUtils.updateNodeAttr(editor, attrs)

  const changeNodeType = (type: string, attrs: Attrs = {}) =>
    editorUtils.changeNodeType(editor, type, attrs)

  const selectNode = (pos: number) => editorUtils.selectNode(editor, pos)

  const insertModule = (content: JSONContent) =>
    editorUtils.insertModule(editor, content)

  return (
    <EditorPageContext.Provider
      value={{
        editor,
        toggleClass,
        updateNodeAttr,
        changeNodeType,
        toggleTwClass,
        selectNode,
        insertModule,
      }}
    >
      {children}
    </EditorPageContext.Provider>
  )
}

export const useEditorPage = () => {
  const context = useContext(EditorPageContext)
  if (!context) {
    throw new Error('useEditorPage must be used within an EditorPageProvider')
  }
  return context
}
