import { Node as ProseMirrorNode } from '@tiptap/pm/model'
import { JSONContent } from '@tiptap/react'
import { IconName } from 'lucide-react/dynamic'

import { BLOCK_NODE } from '@/lib/constants'
import { capitalizeFirstLetter } from '@/lib/utils'

const layerIcons = {
  paragraph: 'pilcrow',
  [BLOCK_NODE]: 'square-dashed',
  blockquote: 'quote',
  bulletList: 'list',
  codeBlock: 'code',
  horizontalRule: 'minus',
  orderedList: 'list-ordered',
} as const

export const getLayerName = ({ attrs, type }: ProseMirrorNode) => {
  if (type.name === BLOCK_NODE) return 'Block'
  if (type.name === 'heading') return `H${attrs.level}`

  return capitalizeFirstLetter(type.name)
}

export const getIconName = ({ type }: JSONContent) => {
  if (!type) {
    return 'pilcrow'
  }

  const icon =
    type in layerIcons ? layerIcons[type as keyof typeof layerIcons] : type

  return icon as IconName
}
