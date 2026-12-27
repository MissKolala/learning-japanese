import { useState } from 'react'
import { getVerbRules } from '../../shared/content'
import { buildVerbQuestions } from './verbQuestions'

export function useVerbQuestions(verbs: Verb[], formIds: string[], count: number): VerbQuestion[] {
  const [questions] = useState(() => buildVerbQuestions(verbs, formIds, count, getVerbRules()))
  return questions
}
