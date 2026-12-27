import courseEntriesData from '../../../content/course/entries'
import courseSentenceSetsData from '../../../content/course/sentenceSets'
import verbSetsData from '../../../content/course/verbSets'
import wordSetsData from '../../../content/course/wordSets'
import verbBasesData from '../../../content/grammar/conjugation/bases'
import verbFormsData from '../../../content/grammar/conjugation/forms'
import grammarSentenceSetsData from '../../../content/grammar/sentenceSets'
import grammarTopicsData from '../../../content/grammar/topics'
import tagsData from '../../../content/vocabulary/tags'
import wordsData from '../../../content/vocabulary/words'

export const grammarTopics: GrammarTopic[] = grammarTopicsData
export const tags: Tag[] = tagsData
export const vocabularyWords: VocabularyWord[] = wordsData
export const wordSets: WordSet[] = wordSetsData
export const courseEntries: CourseEntry[] = courseEntriesData
export const verbSets: VerbSet[] = verbSetsData
export const verbBases: VerbBases = verbBasesData
export const verbForms: VerbForm[] = verbFormsData
export const courseSentenceSets: SentenceSet[] = courseSentenceSetsData
export const grammarSentenceSets: SentenceSet[] = grammarSentenceSetsData

export const markdownFiles: Record<string, string> = import.meta.glob<string>('/content/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})
