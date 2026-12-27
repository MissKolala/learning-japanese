import { shuffle } from '../../shared/utils/shuffle'

export const MIN_FILLERS = 2
export const MAX_FILLERS = 4

export function splitPieces(kanji: string): string[] {
  return kanji.split('|')
}

export function cleanSentence(kanji: string): string {
  return kanji.replaceAll('|', '')
}

function pickFillers(correct: string[], fillers: readonly string[], random: () => number): string[] {
  const wanted = MIN_FILLERS + Math.floor(random() * (MAX_FILLERS - MIN_FILLERS + 1))
  const candidates = [...new Set(fillers)].filter((filler) => !correct.includes(filler))
  return shuffle(candidates, random).slice(0, wanted)
}

export function buildPhraseQuestions(set: SentenceSet, random: () => number = Math.random): PhraseQuestion[] {
  return shuffle(set.sentences, random)
    .slice(0, Math.max(0, set.sentenceCount))
    .map((sentence) => {
      const correct = splitPieces(sentence.kanji)
      const texts = [...correct, ...pickFillers(correct, set.fillers, random)]
      const pieces = texts.map((text, id) => ({ id, text }))
      return { sentence, pieces: shuffle(pieces, random) }
    })
}
