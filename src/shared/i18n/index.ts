import { es } from './es'

export const LANG: keyof LocalizedText = 'es'

export const t: Messages = es

export function localize(text: LocalizedText): string {
  return text[LANG] ?? text.es
}
