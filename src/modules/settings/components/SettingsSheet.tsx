'use client'

import { Settings } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { capitalizeFirstLetter } from '@/lib/utils'

import { pageFields, siteFields } from '../fields'
import {
  emptyPageSettings,
  emptySiteSettings,
  pageSettingsSchema,
  siteSettingsSchema,
} from '../schema'

import { SettingsForm } from './SettingsForm'

// Both tabs stay mounted so switching between them keeps unsaved edits
const tabContentClass =
  'flex min-h-0 flex-col data-[state=inactive]:hidden border-t'

export function SettingsSheet({ slug }: { slug: string }) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" aria-label="Settings">
          <Settings />
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full gap-0 sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Settings</SheetTitle>
          <SheetDescription>
            Page fields left empty use the global value.
          </SheetDescription>
        </SheetHeader>
        <Tabs
          defaultValue={slug ? 'page' : 'global'}
          className="min-h-0 flex-1 gap-4"
        >
          <TabsList className="mx-4 w-auto self-stretch">
            <TabsTrigger value="page" disabled={!slug}>
              {slug ? `Page: ${capitalizeFirstLetter(slug)}` : 'Page'}
            </TabsTrigger>
            <TabsTrigger value="global">Global</TabsTrigger>
          </TabsList>
          {slug && (
            <TabsContent value="page" forceMount className={tabContentClass}>
              <SettingsForm
                endpoint={`/api/pages/${encodeURIComponent(slug)}/settings`}
                schema={pageSettingsSchema}
                empty={emptyPageSettings}
                fields={pageFields}
              />
            </TabsContent>
          )}
          <TabsContent value="global" forceMount className={tabContentClass}>
            <SettingsForm
              endpoint="/api/settings"
              schema={siteSettingsSchema}
              empty={emptySiteSettings}
              fields={siteFields}
            />
          </TabsContent>
        </Tabs>
      </SheetContent>
    </Sheet>
  )
}
