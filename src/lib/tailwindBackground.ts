import { updateTwClass } from './twClassToggle'
import { cn } from './utils'

// Tailwind's default palette. The classes are built at runtime, so every color
// here must also be in the `@source inline` list in globals.css
export const twColorFamilies = [
  'red',
  'orange',
  'amber',
  'yellow',
  'lime',
  'green',
  'emerald',
  'teal',
  'cyan',
  'sky',
  'blue',
  'indigo',
  'violet',
  'purple',
  'fuchsia',
  'pink',
  'rose',
  'slate',
  'gray',
  'zinc',
  'neutral',
  'stone',
  'mauve',
  'olive',
  'mist',
  'taupe',
]

// Colors without shades
export const twPlainColors = ['black', 'white']

export const twShades = [
  '50',
  '100',
  '200',
  '300',
  '400',
  '500',
  '600',
  '700',
  '800',
  '900',
  '950',
]

export const DEFAULT_SHADE = '500'
export const FULL_OPACITY = 100

// 100, 95, … 5
export const twOpacities = Array.from({ length: 20 }, (_, i) => 100 - i * 5)

export type TBackground = {
  family: string
  shade: string | null
  opacity: number
}

const COLOR_CLASS = /^bg-([a-z]+)(?:-(\d+))?(?:\/\(--bg-opacity\))?$/
const OPACITY_CLASS = /^\[--bg-opacity:(\d+)%\]$/

const getTokens = (className: string | null | undefined) =>
  (className ?? '').split(/\s+/).filter(Boolean)

export const getColorName = (family: string, shade: string | null) =>
  shade ? `${family}-${shade}` : family

export const getBackground = (
  className: string | null | undefined
): TBackground | null => {
  const tokens = getTokens(className)

  for (const token of tokens) {
    const [, family, shade = null] = token.match(COLOR_CLASS) ?? []
    const isColor = shade
      ? twColorFamilies.includes(family) && twShades.includes(shade)
      : twPlainColors.includes(family)

    if (isColor) {
      const opacity = tokens
        .map((cls) => cls.match(OPACITY_CLASS)?.[1])
        .find(Boolean)
      return { family, shade, opacity: opacity ? Number(opacity) : FULL_OPACITY }
    }
  }

  return null
}

/**
 * Replaces the background in a class list, or removes it when it is null.
 *
 * Opacity goes through a CSS variable (`bg-red-500/(--bg-opacity)
 * [--bg-opacity:50%]`) because generating `bg-red-500/50` for every color and
 * opacity would add around 500 KB of CSS to every page.
 */
export const setBackground = (
  className: string | null | undefined,
  background: TBackground | null
): string => {
  const rest = getTokens(updateTwClass(className, 'bg', null)).filter(
    (cls) => !OPACITY_CLASS.test(cls)
  )

  if (!background) return cn(rest)

  const { family, opacity, shade } = background
  const colorClass = `bg-${getColorName(family, shade)}`

  return opacity === FULL_OPACITY
    ? cn(rest, colorClass)
    : cn(rest, `${colorClass}/(--bg-opacity)`, `[--bg-opacity:${opacity}%]`)
}
