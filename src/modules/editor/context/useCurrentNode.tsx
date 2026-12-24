'use client'

import { createContext, useContext, useEffect, useState } from 'react'

import { Attrs, Node as ProseMirrorNode } from '@tiptap/pm/model'

import { getCurrentNode } from '@/lib/editor'

import { NODE_ATTRS_UPDATED_EVENT } from '../events/nodeAttrsUpdated'

import { useEditorPage } from './useEditorPage'

type UseCurrentNodeResult = {
  node: ProseMirrorNode | null
  // Position right before the node, or null for the document itself
  pos: number | null
  attributes: Attrs
  type: string | null
  isActive: boolean
}

const defaultResult: UseCurrentNodeResult = {
  node: null,
  pos: null,
  attributes: {},
  type: null,
  isActive: false,
}

const CurrentNodeContext = createContext<UseCurrentNodeResult>(defaultResult)

export const useCurrentNode = () => {
  const context = useContext(CurrentNodeContext)
  if (!context) {
    throw new Error('useCurrentNode must be used within an CurrentNodeProvider')
  }
  return context
}

export const CurrentNodeProvider = ({
  children,
}: {
  children: React.ReactNode
}) => {
  const { editor } = useEditorPage()
  const [result, setResult] = useState<UseCurrentNodeResult>(defaultResult)

  useEffect(() => {
    if (!editor) return

    const updateSelection = () => {
      try {
        if (!editor.isActive) {
          setResult(defaultResult)
          return
        }

        const { node, pos } = getCurrentNode(editor.state)

        setResult({
          node,
          pos,
          attributes: node.attrs,
          type: node.type.name,
          isActive: true,
        })
      } catch (error) {
        console.error('Error getting current node:', error)
        setResult(defaultResult)
      }
    }

    updateSelection()
    // Not `selectionUpdate`: undo and attribute changes keep the selection
    editor.on('transaction', updateSelection)
    window.addEventListener(NODE_ATTRS_UPDATED_EVENT, updateSelection)

    return () => {
      editor.off('transaction', updateSelection)
      window.removeEventListener(NODE_ATTRS_UPDATED_EVENT, updateSelection)
    }
  }, [editor])

  return (
    <CurrentNodeContext.Provider value={result}>
      {children}
    </CurrentNodeContext.Provider>
  )
}
