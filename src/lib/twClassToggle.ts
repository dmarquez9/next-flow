// utils/tailwindClassToggle.ts
import { cn } from '@/lib/utils'

export type TwClassType =
  | 'mt'
  | 'mb'
  | 'ml'
  | 'mr'
  | 'pt'
  | 'pb'
  | 'pl'
  | 'pr'
  | 'color'
  | 'bg'
  | 'border'

// qué prefijos de Tailwind pertenecen a cada "tipo"
const TW_PREFIX_MAP: Record<TwClassType, string[]> = {
  mt: ['mt-'],
  mb: ['mb-'],
  ml: ['ml-'],
  mr: ['mr-'],
  pt: ['pt-'],
  pb: ['pb-'],
  pl: ['pl-'],
  pr: ['pr-'],
  color: ['text-'],
  bg: ['bg-'],
  border: ['border-'],
}

/**
 * Recibe las clases actuales y aplica un toggle para:
 *  - spacing: mt, mr, pl, etc.
 *  - color: text-*
 *  - bg: bg-*
 *  - border: border-*
 */
export const updateTwClass = (
  baseClass: string | null | undefined,
  type: TwClassType,
  value: string | null | undefined,
): string => {
  const prefixes = TW_PREFIX_MAP[type]
  const tokens = (baseClass ?? '').split(/\s+/).filter(Boolean)

  // 1) quitar todas las clases del mismo grupo (mt-*, text-*, bg-*, etc.)
  const withoutGroup = tokens.filter(
    (cls) => !prefixes.some((prefix) => cls.startsWith(prefix)),
  )

  if (!value) {
    // si no hay valor → solo limpiamos el grupo
    return cn(withoutGroup)
  }

  // 2) construir la clase nueva del grupo
  const targetClass =
    type === 'color'
      ? `text-${value}` // ej. color: "red-500" → "text-red-500"
      : type === 'bg'
        ? `bg-${value}` // ej. bg: "blue-100" → "bg-blue-100"
        : type === 'border'
          ? `border-${value}` // ej. border: "slate-900" → "border-slate-900"
          : `${type}-${value}` // spacing: "mt", "pt", etc. → "mt-8"

  const alreadySelected = tokens.includes(targetClass)

  // 3) toggle:
  //    - si ya estaba → lo quitamos (solo queda withoutGroup)
  //    - si no estaba → lo añadimos
  const finalTokens = alreadySelected
    ? withoutGroup
    : [...withoutGroup, targetClass]

  return cn(finalTokens)
}
