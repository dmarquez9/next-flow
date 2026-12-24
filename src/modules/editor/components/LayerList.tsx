'use client'
import { Node as ProseMirrorNode } from '@tiptap/pm/model'
import { DynamicIcon } from 'lucide-react/dynamic'

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
} from '@/components/ui/sidebar'
import { BLOCK_NODE } from '@/lib/constants'

import { useCurrentNode } from '../context/useCurrentNode'
import { useEditorPage } from '../context/useEditorPage'
import { getIconName, getLayerName } from '../utils'

type Layer = { node: ProseMirrorNode; pos: number }

// `start` is the document position where the parent's content begins
const getLayers = (parent: ProseMirrorNode, start: number): Layer[] => {
  const layers: Layer[] = []
  parent.forEach((node, offset) => layers.push({ node, pos: start + offset }))
  return layers
}

function LayerItem({ node, pos }: Layer) {
  const { selectNode } = useEditorPage()
  const { pos: currentPos } = useCurrentNode()
  const isActive = pos === currentPos

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        isActive={isActive}
        aria-current={isActive || undefined}
        onClick={() => selectNode(pos)}
      >
        <DynamicIcon name={getIconName({ type: node.type.name })} />
        <span>{getLayerName(node)}</span>
      </SidebarMenuButton>
      {node.type.name === BLOCK_NODE && (
        <SidebarMenuSub className="mr-0 pr-0">
          {getLayers(node, pos + 1).map((layer, index) => (
            <LayerItem key={`${index}-${layer.node.type.name}`} {...layer} />
          ))}
        </SidebarMenuSub>
      )}
    </SidebarMenuItem>
  )
}

export default function LayerList() {
  const { editor } = useEditorPage()

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Layers</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {getLayers(editor.state.doc, 0).map((layer, index) => (
            <LayerItem key={`${index}-${layer.node.type.name}`} {...layer} />
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}
