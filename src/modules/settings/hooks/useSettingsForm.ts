'use client'

import { useEffect, useState } from 'react'

import { zodResolver } from '@hookform/resolvers/zod'
import { DefaultValues, FieldValues, useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'

type Status = 'loading' | 'ready' | 'error'

async function requestSettings<T>(endpoint: string, init?: RequestInit) {
  const response = await fetch(endpoint, init)
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data.settings as T
}

export function useSettingsForm<T extends FieldValues>(
  endpoint: string,
  schema: z.ZodType<T, T>,
  empty: T
) {
  const [status, setStatus] = useState<Status>('loading')
  const form = useForm<T, unknown, T>({
    resolver: zodResolver(schema),
    defaultValues: empty as DefaultValues<T>,
  })
  const { reset } = form

  useEffect(() => {
    const controller = new AbortController()

    requestSettings<T>(endpoint, { signal: controller.signal })
      .then((settings) => {
        reset(settings)
        setStatus('ready')
      })
      .catch((error) => {
        if (controller.signal.aborted) return
        console.error('Error fetching settings:', error)
        setStatus('error')
      })

    return () => controller.abort()
  }, [endpoint, reset])

  const save = form.handleSubmit(async (values) => {
    try {
      const saved = await requestSettings<T>(endpoint, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })
      reset(saved)
      toast.success('Settings saved')
    } catch (error) {
      console.error('Error saving settings:', error)
      toast.error('Failed to save settings. Please try again.')
    }
  })

  return { form, save, status }
}
