'use client'

import { ChevronDown } from 'lucide-react'

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenuItem,
} from '@/components/ui/sidebar'
import {
  DEFAULT_SHADE,
  FULL_OPACITY,
  getBackground,
  getColorName,
  setBackground,
  TBackground,
  twColorFamilies,
  twOpacities,
  twPlainColors,
  twShades,
} from '@/lib/tailwindBackground'
import { cn } from '@/lib/utils'

import { useCurrentNode } from '../../context/useCurrentNode'
import { useEditorPage } from '../../context/useEditorPage'
import { emitNodeAttrsUpdated } from '../../events/nodeAttrsUpdated'

const NO_COLOR = 'none'

const getSwatchColor = (family: string) =>
  twPlainColors.includes(family)
    ? family
    : getColorName(family, DEFAULT_SHADE)

type SwatchProps = {
  color: string
  isSelected: boolean
  label: string
  onClick: () => void
}

function Swatch({ color, isSelected, label, onClick }: SwatchProps) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={isSelected}
      onClick={onClick}
      className={cn(
        'aspect-square w-full rounded-sm border border-foreground/10 outline-none focus-visible:ring-2 focus-visible:ring-ring',
        `bg-${color}`,
        isSelected &&
          'ring-2 ring-foreground ring-offset-1 ring-offset-sidebar'
      )}
    />
  )
}

export default function BackgroundGroup() {
  const { editor, updateNodeAttr } = useEditorPage()
  const { node, type } = useCurrentNode()

  // Nodes such as code blocks have no class attribute to write to
  if (!node || !type || !('class' in node.attrs)) {
    return null
  }

  // Read from the editor, not from `node`, so undo and redo are reflected
  const className: string | null = editor.getAttributes(type).class
  const background = getBackground(className)

  const handleChange = (value: TBackground | null) => {
    updateNodeAttr({ class: setBackground(className, value) })
    emitNodeAttrsUpdated({ category: 'style', keys: ['bg'] })
  }

  const handleFamilyChange = (family: string) => {
    if (family === NO_COLOR) {
      handleChange(null)
      return
    }

    handleChange({
      family,
      shade: twPlainColors.includes(family)
        ? null
        : (background?.shade ?? DEFAULT_SHADE),
      opacity: background?.opacity ?? FULL_OPACITY,
    })
  }

  return (
    <SidebarMenuItem>
      <Collapsible defaultOpen className="group/collapsible">
        <SidebarGroup>
          <SidebarGroupLabel asChild>
            <CollapsibleTrigger>
              <span className="text-base">Background</span>
              <ChevronDown className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180" />
            </CollapsibleTrigger>
          </SidebarGroupLabel>
          <CollapsibleContent className="py-4 px-2">
            <SidebarGroupContent className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="background-color">Color</Label>
                <Select
                  value={background?.family ?? NO_COLOR}
                  onValueChange={handleFamilyChange}
                >
                  <SelectTrigger id="background-color" size="sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={NO_COLOR}>None</SelectItem>
                    {[...twPlainColors, ...twColorFamilies].map((family) => (
                      <SelectItem key={family} value={family}>
                        <span
                          aria-hidden
                          className={cn(
                            'size-4 rounded-sm border border-foreground/10',
                            `bg-${getSwatchColor(family)}`
                          )}
                        />
                        {family}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {background?.shade && (
                <div className="flex flex-col gap-2">
                  <Label asChild>
                    <span>Shade</span>
                  </Label>
                  <div
                    role="group"
                    aria-label="Background shade"
                    className="grid grid-cols-11 gap-1"
                  >
                    {twShades.map((shade) => (
                      <Swatch
                        key={shade}
                        label={getColorName(background.family, shade)}
                        color={getColorName(background.family, shade)}
                        isSelected={background.shade === shade}
                        onClick={() => handleChange({ ...background, shade })}
                      />
                    ))}
                  </div>
                </div>
              )}

              {background && (
                <div className="flex items-center justify-between">
                  <Label htmlFor="background-opacity">Opacity</Label>
                  <Select
                    value={String(background.opacity)}
                    onValueChange={(value) =>
                      handleChange({ ...background, opacity: Number(value) })
                    }
                  >
                    <SelectTrigger id="background-opacity" size="sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {twOpacities.map((opacity) => (
                        <SelectItem key={opacity} value={String(opacity)}>
                          {opacity}%
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
            </SidebarGroupContent>
          </CollapsibleContent>
        </SidebarGroup>
      </Collapsible>
    </SidebarMenuItem>
  )
}
