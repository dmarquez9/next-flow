'use client'

import { ChangeEvent, ComponentProps, useRef, useState } from 'react'

import { Loader2, Upload, X } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { IMAGE_ACCEPT, isUploadedImage, MAX_IMAGE_SIZE } from '@/lib/images'

type ImageInputProps = Omit<
  ComponentProps<typeof Input>,
  'onChange' | 'type' | 'value'
> & {
  value: string
  onChange: (value: string) => void
}

async function uploadImage(file: File): Promise<string> {
  if (file.size > MAX_IMAGE_SIZE) {
    throw new Error('The image must be 4 MB or smaller.')
  }

  const body = new FormData()
  body.append('file', file)
  const response = await fetch('/api/images', { method: 'POST', body })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data.url
}

// Takes either an uploaded file or the URL of an image hosted elsewhere
export function ImageInput({ onChange, value, ...props }: ImageInputProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isUploading, setIsUploading] = useState(false)
  const isUploaded = isUploadedImage(value)

  const handleFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    // Lets the same file be picked again
    event.target.value = ''
    if (!file) return

    setIsUploading(true)
    try {
      onChange(await uploadImage(file))
    } catch (error) {
      console.error('Error uploading image:', error)
      toast.error(
        error instanceof Error ? error.message : 'Failed to upload the image.'
      )
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="flex items-center gap-2">
      <input
        ref={fileInputRef}
        type="file"
        accept={IMAGE_ACCEPT}
        aria-label="Image file"
        className="hidden"
        onChange={handleFile}
      />
      {isUploaded ? (
        <div className="flex h-20 min-w-0 flex-1 items-center justify-center rounded-md border p-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt="Uploaded image"
            className="max-h-full max-w-full object-contain"
          />
        </div>
      ) : (
        <Input
          {...props}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
      <Button
        type="button"
        variant="outline"
        size="icon"
        aria-label={isUploaded ? 'Replace image' : 'Upload image'}
        disabled={isUploading}
        onClick={() => fileInputRef.current?.click()}
      >
        {isUploading ? <Loader2 className="animate-spin" /> : <Upload />}
      </Button>
      {isUploaded && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Remove image"
          onClick={() => onChange('')}
        >
          <X />
        </Button>
      )}
    </div>
  )
}
