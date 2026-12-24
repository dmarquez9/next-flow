'use client'

import * as React from 'react'

import { ThemeProvider as NextThemesProvider } from 'next-themes'

// next-themes renders an inline <script> that only matters in the server HTML.
// React 19 warns when a script is rendered on the client, so there it is marked
// as a data block, which React ignores
const scriptProps =
  typeof window === 'undefined' ? undefined : { type: 'application/json' }

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider scriptProps={scriptProps} {...props}>
      {children}
    </NextThemesProvider>
  )
}
