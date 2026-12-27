type LocalizedText = {
  es: string
  en?: string
}

type Level = 'N5' | 'N4' | 'N3' | 'N2' | 'N1'

type GrammarTopic = {
  id: string
  level: Level
  title: LocalizedText
  sentenceSetId?: string
}

type Tag = {
  id: string
  title: LocalizedText
}

type Word = {
  id: string
  meaning: LocalizedText
  kana: string
  kanji?: string
}

type VocabularyWord = Word & {
  level: Level
  tags: string[]
}

type WordSet = {
  id: string
  words: Word[]
}

type CourseEntryBase = {
  id: string
  title: LocalizedText
}

type CourseEntry =
  | (CourseEntryBase & { type: 'grammar-lesson' })
  | (CourseEntryBase & { type: 'vocabulary-study'; wordSetId: string })
  | (CourseEntryBase & { type: 'vocabulary-write'; wordSetId: string })
  | (CourseEntryBase & { type: 'vocabulary-match'; wordSetId: string })
  | (CourseEntryBase & { type: 'grammar-verbs'; verbSetIds: string[]; forms: string[]; questionCount: number })
  | (CourseEntryBase & { type: 'grammar-phrases'; sentenceSetId: string })

type CourseEntryType = CourseEntry['type']

type VerbType = 'ichidan' | 'godan' | 'suru' | 'kuru' | 'iku' | 'aru' | 'irassharu' | 'kudasaru'

type VerbBaseId = '1' | '2' | '3' | '4' | '5' | 'te' | 'ta'

type Verb = Word & { type: VerbType }

type VerbSet = {
  id: string
  verbs: Verb[]
}

type VerbEnding = {
  ending: string
  bases: Record<VerbBaseId, string | null>
}

type VerbTypeBases = {
  kana: VerbEnding[]
  kanji?: VerbEnding[]
}

type VerbBases = Record<VerbType, VerbTypeBases>

type VerbFormRule = { base: VerbBaseId; suffix?: string } | { replaceEnding: string; with: string }

type VerbForm = {
  id: string
  label: LocalizedText
  rule?: VerbFormRule
  byType?: Partial<Record<VerbType, VerbFormRule | null>>
  derived?: { of: string; as: string }
}

type VerbRules = {
  bases: VerbBases
  forms: VerbForm[]
}

type VerbAnswer = { kana: string; kanji?: string }

type VerbQuestion = {
  verb: Verb
  form: VerbForm
  answer: VerbAnswer
}

type VocabularyGroup = {
  id: string
  level: Level
  tag: Tag
  words: VocabularyWord[]
}

type Sentence = {
  meaning: LocalizedText
  kanji: string
  kana: string
}

type SentenceSet = {
  id: string
  sentenceCount: number
  sentences: Sentence[]
  fillers: string[]
}

type SentencePiece = { id: number; text: string }

type PhraseQuestion = {
  sentence: Sentence
  pieces: SentencePiece[]
}

type ProgressSnapshot = {
  learnedWords: string[]
  completedEntries: string[]
}

type ProgressRepository = {
  load(): Promise<ProgressSnapshot>
  save(snapshot: ProgressSnapshot): Promise<void>
}

type ParseResult = { ok: true; progress: ProgressSnapshot } | { ok: false; reason: 'not-json' | 'not-a-backup' | 'newer-version' }

type Point = { x: number; y: number }

type StrokeSample = Point & { pressure: number; pointerType: string }

type StrokeSegment = { from: Point; control: Point; to: Point; width: number }

type Stroke = {
  dot: Point & { radius: number }
  add: (sample: StrokeSample) => StrokeSegment[]
  end: () => StrokeSegment[]
}

type DrawingCanvasHandle = {
  clear: () => void
  toDataURL: () => string
}

type Preview = { id: number; src: string }

type WriteState = {
  index: number
  phase: 'drawing' | 'revealed'
  previews: Preview[]
  nextId: number
}

type WriteAction =
  | { type: 'drawNext'; src: string }
  | { type: 'deletePreview'; id: number }
  | { type: 'done'; pendingSrc?: string }
  | { type: 'nextWord' }

type MatchLanguage = 'es' | 'ja'

type MatchQuestion = {
  word: Word
  language: MatchLanguage
  options: Word[]
}


type ButtonVariant = 'primary' | 'secondary' | 'ghost'

type Messages = typeof import('../i18n/es').es
