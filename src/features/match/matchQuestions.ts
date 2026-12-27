import { localize } from '../../shared/i18n'
import { shuffle } from '../../shared/utils/shuffle'

export const OPTION_COUNT = 4

function sharesJapanese(a: Word, b: Word): boolean {
  return a.kana === b.kana || (!!a.kanji && a.kanji === b.kanji)
}

function sameMeaning(a: Word, b: Word): boolean {
  return localize(a.meaning) === localize(b.meaning)
}

function pickWrongOptions(word: Word, language: MatchLanguage, pool: readonly Word[], random: () => number): Word[] {
  const clash = language === 'es' ? sharesJapanese : sameMeaning
  const picked: Word[] = []
  for (const candidate of shuffle(pool, random)) {
    if (picked.length === OPTION_COUNT - 1) break
    if (candidate.id === word.id || sharesJapanese(candidate, word) || sameMeaning(candidate, word)) continue
    if (picked.some((other) => other.id === candidate.id || clash(other, candidate))) continue
    picked.push(candidate)
  }
  return picked
}

export function buildMatchQuestions(
  words: readonly Word[],
  pool: readonly Word[] = words,
  random: () => number = Math.random,
): MatchQuestion[] {
  return shuffle(words, random).map((word) => {
    const language: MatchLanguage = random() < 0.5 ? 'es' : 'ja'
    const options = shuffle([word, ...pickWrongOptions(word, language, pool, random)], random)
    return { word, language, options }
  })
}
