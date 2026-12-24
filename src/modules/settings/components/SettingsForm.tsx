'use client'

import { Loader2 } from 'lucide-react'
import { FieldValues, Path } from 'react-hook-form'
import { z } from 'zod'

import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'

import { useSettingsForm } from '../hooks/useSettingsForm'

import { ImageInput } from './ImageInput'

export type SettingsField<T extends FieldValues> = {
  name: Path<T>
  label: string
  type?: 'text' | 'textarea' | 'switch' | 'image'
  description?: string
  placeholder?: string
}

type SettingsFormProps<T extends FieldValues> = {
  endpoint: string
  schema: z.ZodType<T, T>
  empty: T
  fields: SettingsField<T>[]
}

export function SettingsForm<T extends FieldValues>({
  empty,
  endpoint,
  fields,
  schema,
}: SettingsFormProps<T>) {
  const { form, save, status } = useSettingsForm(endpoint, schema, empty)
  const { isDirty, isSubmitting } = form.formState

  if (status === 'loading') {
    return (
      <div className="space-y-6 p-4">
        {fields.map(({ name }) => (
          <Skeleton key={name} className="h-14 w-full" />
        ))}
      </div>
    )
  }

  if (status === 'error') {
    return (
      <p role="alert" className="text-destructive p-4 text-sm">
        Could not load the settings. Close this panel and try again.
      </p>
    )
  }

  return (
    <Form {...form}>
      <form onSubmit={save} noValidate className="flex min-h-0 flex-1 flex-col">
        <div className="flex-1 space-y-6 overflow-y-auto p-4">
          {fields.map(({ description, label, name, placeholder, type }) => (
            <FormField
              key={name}
              control={form.control}
              name={name}
              render={({ field }) =>
                type === 'switch' ? (
                  <FormItem className="flex items-center justify-between gap-4 rounded-lg border p-3">
                    <div className="space-y-1">
                      <FormLabel>{label}</FormLabel>
                      <FormDescription>{description}</FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        ref={field.ref}
                        name={field.name}
                        checked={field.value}
                        onBlur={field.onBlur}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                ) : (
                  <FormItem>
                    <FormLabel>{label}</FormLabel>
                    <FormControl>
                      {type === 'textarea' ? (
                        <Textarea placeholder={placeholder} {...field} />
                      ) : type === 'image' ? (
                        <ImageInput placeholder={placeholder} {...field} />
                      ) : (
                        <Input placeholder={placeholder} {...field} />
                      )}
                    </FormControl>
                    {description && (
                      <FormDescription>{description}</FormDescription>
                    )}
                    <FormMessage />
                  </FormItem>
                )
              }
            />
          ))}
        </div>
        <div className="border-t p-4">
          <Button
            type="submit"
            className="w-full"
            disabled={!isDirty || isSubmitting}
          >
            {isSubmitting && <Loader2 className="animate-spin" />}
            Save settings
          </Button>
        </div>
      </form>
    </Form>
  )
}
