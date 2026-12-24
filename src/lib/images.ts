export const IMAGE_PATH = '/api/images/'

// Hosts such as Vercel reject request bodies over 4.5 MB
export const MAX_IMAGE_SIZE = 4 * 1024 * 1024

export const IMAGE_ACCEPT =
  'image/png,image/jpeg,image/webp,image/gif,image/x-icon,.ico'

export const isUploadedImage = (value: string) =>
  /^\/api\/images\/[a-z0-9]+$/.test(value)

const ascii = (bytes: Uint8Array, start: number, end: number) =>
  String.fromCharCode(...bytes.subarray(start, end))

// Reads the type from the file's first bytes, since the name and the type sent
// by the browser can't be trusted. SVG is left out because it can run scripts
export function detectImageType(bytes: Uint8Array): string | null {
  if (ascii(bytes, 0, 8) === '\x89PNG\r\n\x1a\n') return 'image/png'
  if (ascii(bytes, 0, 3) === '\xff\xd8\xff') return 'image/jpeg'
  if (/^GIF8[79]a$/.test(ascii(bytes, 0, 6))) return 'image/gif'
  if (ascii(bytes, 0, 4) === 'RIFF' && ascii(bytes, 8, 12) === 'WEBP') {
    return 'image/webp'
  }
  if (ascii(bytes, 0, 4) === '\x00\x00\x01\x00') return 'image/x-icon'
  return null
}
