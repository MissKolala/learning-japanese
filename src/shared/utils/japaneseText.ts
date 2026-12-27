export function japaneseText(word: Pick<Word, 'kana' | 'kanji'>): string {
  return word.kanji || word.kana
}
