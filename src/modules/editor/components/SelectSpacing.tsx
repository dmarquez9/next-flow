'use client'

import { memo } from 'react'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { twSpacing } from '@/lib/constants'
import { TSpacingKey } from '@/types'

import { useCurrentNode } from '../context/useCurrentNode'
import { useEditorPage } from '../context/useEditorPage'
import { emitNodeAttrsUpdated } from '../events/nodeAttrsUpdated'

const DEFAULT_SPACING = '0'

function SelectSpacing({ spacingKey }: { spacingKey: TSpacingKey }) {
  const { toggleTwClass } = useEditorPage()
  const { node } = useCurrentNode()

  const handleValueChange = (value: string) => {
    toggleTwClass(spacingKey, value)
    emitNodeAttrsUpdated({ category: 'spacing', keys: [spacingKey] })
  }

  const handleGetCurrentValue = () => {
    if (!node?.attrs.class) return DEFAULT_SPACING

    const spacingClass = node?.attrs?.class
      .split(' ')
      .find((cls: string) => cls.startsWith(spacingKey))

    return spacingClass?.split('-')[1] || DEFAULT_SPACING
  }

  const currentValue = handleGetCurrentValue()

  return (
    <Select value={currentValue} onValueChange={handleValueChange}>
      <SelectTrigger className="border-0 focus:outline-none focus:ring-0 focus:border-0 p-0 h-auto [&>svg]:hidden">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {twSpacing.map((key) => (
          <SelectItem key={`select-${spacingKey}-${key}`} value={key}>
            {key}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export default memo(SelectSpacing)
