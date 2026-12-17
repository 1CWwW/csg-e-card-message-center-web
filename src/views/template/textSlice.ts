import type { TemplateTextSlice } from '../../types/template'

export const TEXT_SLICE_BLOCK = 'text_slice'
export const TEXT_SLICE_VALUE_PORT = 'VALUE'
export const DEFAULT_TEXT_SLICE: Readonly<TemplateTextSlice> = {
  direction: 'RIGHT',
  start: 1,
  length: 2,
}

export const textSliceDirections: Record<TemplateTextSlice['direction'], string> = {
  LEFT: '从左',
  RIGHT: '从右',
}

export const isTextSliceType = (type: string) => type === 'STRING' || type === 'NUMBER'

export const isTextSliceConfig = (value: unknown): value is TemplateTextSlice => {
  if (typeof value !== 'object' || value === null) return false

  const { direction, start, length } = value as Partial<TemplateTextSlice>
  return (direction === 'LEFT' || direction === 'RIGHT') &&
    typeof start === 'number' && Number.isSafeInteger(start) && start > 0 &&
    typeof length === 'number' && Number.isSafeInteger(length) && length > 0
}

export const sliceText = (value: string | number, config: TemplateTextSlice) => {
  const plainText = typeof value === 'number'
    ? (value || 0).toLocaleString('en-US', { useGrouping: false, maximumSignificantDigits: 21 })
    : value
  const characters = Array.from(plainText)
  if (config.start > characters.length) return ''

  if (config.direction === 'RIGHT') {
    const end = characters.length - config.start + 1
    return characters.slice(Math.max(0, end - config.length), end).join('')
  }

  const start = config.start - 1
  return characters.slice(start, start + config.length).join('')
}
