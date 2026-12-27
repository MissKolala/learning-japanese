import { LANG } from '../i18n'
import {
  courseEntries,
  courseSentenceSets,
  grammarSentenceSets,
  grammarTopics,
  markdownFiles,
  tags,
  verbBases,
  verbForms,
  verbSets,
  vocabularyWords,
  wordSets,
} from './data'

export const LEVELS: readonly Level[] = ['N5', 'N4', 'N3', 'N2', 'N1']

export { courseEntries, grammarTopics, tags, verbBases, verbForms, verbSets, vocabularyWords, wordSets }
export { conjugate } from './conjugation'

type MarkdownFolder = 'grammar/topics' | 'course/lessons'

export function getMarkdown(folder: MarkdownFolder, id: string): string | undefined {
  return markdownFiles[`/content/${folder}/${id}/${LANG}.md`] ?? markdownFiles[`/content/${folder}/${id}/es.md`]
}

type LevelGroup<T> = { level: Level; items: T[] }

export function groupByLevel<T extends { level: Level }>(items: T[]): LevelGroup<T>[] {
  return LEVELS.map((level) => ({ level, items: items.filter((item) => item.level === level) })).filter(
    (group) => group.items.length > 0,
  )
}

export function getGrammarTopicsByLevel(topics: GrammarTopic[] = grammarTopics): LevelGroup<GrammarTopic>[] {
  return groupByLevel(topics)
}

export function getGrammarTopic(id: string): (GrammarTopic & { markdown: string }) | undefined {
  const topic = grammarTopics.find((item) => item.id === id)
  if (!topic) return undefined
  return { ...topic, markdown: getMarkdown('grammar/topics', id) ?? '' }
}

export function getVocabularyGroups(
  words: VocabularyWord[] = vocabularyWords,
  tagList: Tag[] = tags,
): LevelGroup<VocabularyGroup>[] {
  return LEVELS.map((level) => ({
    level,
    items: tagList
      .map((tag) => ({
        id: `${level.toLowerCase()}-${tag.id}`,
        level,
        tag,
        words: words.filter((word) => word.level === level && word.tags.includes(tag.id)),
      }))
      .filter((group) => group.words.length > 0),
  })).filter((group) => group.items.length > 0)
}

export function getVocabularyGroup(id: string): VocabularyGroup | undefined {
  return getVocabularyGroups()
    .flatMap((group) => group.items)
    .find((group) => group.id === id)
}

export function getCourseEntries(): CourseEntry[] {
  return courseEntries
}

export function getCourseEntry(id: string): CourseEntry | undefined {
  return courseEntries.find((entry) => entry.id === id)
}

export function getWordSet(id: string): WordSet | undefined {
  return wordSets.find((set) => set.id === id)
}

export function getVerbSet(id: string): VerbSet | undefined {
  return verbSets.find((set) => set.id === id)
}

export function getVerbRules(): VerbRules {
  return { bases: verbBases, forms: verbForms }
}

export function getCourseSentenceSet(id: string): SentenceSet | undefined {
  return courseSentenceSets.find((set) => set.id === id)
}

export function getGrammarSentenceSet(id: string): SentenceSet | undefined {
  return grammarSentenceSets.find((set) => set.id === id)
}
