import { JSONContent } from '@tiptap/react'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function capitalizeFirstLetter(text: string): string {
  if (!text) return ''
  return text.charAt(0).toUpperCase() + text.slice(1)
}

export function getInitials(name: string): string {
  const words = name.trim().split(' ')
  const firstInitial = words[0]?.charAt(0).toUpperCase() || ''
  const secondInitial = words[1]?.charAt(0).toUpperCase() || ''

  return firstInitial + secondInitial
}

export function renderNodeAttrs(node: JSONContent) {
  if (!node.attrs) return {}
  const { class: className, id } = node.attrs

  return {
    ...(className && { className }),
    ...(id && { id }),
  }
}

// A page cleared in the editor still holds an empty paragraph, so look for text
export function hasContent(node: JSONContent): boolean {
  return Boolean(node.text?.trim()) || (node.content?.some(hasContent) ?? false)
}
