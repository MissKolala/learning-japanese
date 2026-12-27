import { conjugate } from '../../shared/content'
import { shuffle } from '../../shared/utils/shuffle'

export function buildVerbQuestions(
  verbs: readonly Verb[],
  formIds: readonly string[],
  count: number,
  rules: VerbRules,
  random: () => number = Math.random,
): VerbQuestion[] {
  const uniqueVerbs = [...new Map(verbs.map((verb) => [verb.id, verb])).values()]
  const pairs: VerbQuestion[] = []
  for (const verb of uniqueVerbs) {
    for (const formId of new Set(formIds)) {
      const form = rules.forms.find((item) => item.id === formId)
      const answer = form && conjugate(verb, formId, rules)
      if (form && answer) pairs.push({ verb, form, answer })
    }
  }
  return shuffle(pairs, random).slice(0, Math.max(0, count))
}

export function checkVerbAnswer(input: string, answer: VerbAnswer): boolean {
  const value = input.trim()
  return value !== '' && (value === answer.kana || value === answer.kanji)
}
