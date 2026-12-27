import { useProgressStore } from './progressStore'

export { backupFileName, createBackup, parseBackup } from './backup'
export { createDexieRepository } from './dexieRepository'
export { createInMemoryRepository } from './progressRepository'
export { setProgressRepository, useProgressStore } from './progressStore'

export function useWordLearned(id: string): boolean {
  return useProgressStore((state) => Boolean(state.learnedWords[id]))
}

export function useEntryCompleted(id: string): boolean {
  return useProgressStore((state) => Boolean(state.completedEntries[id]))
}

export function useLearnedCount(ids: string[]): number {
  return useProgressStore((state) => ids.filter((id) => state.learnedWords[id]).length)
}

export function useProgressActions() {
  const setWordLearned = useProgressStore((state) => state.setWordLearned)
  const setEntryCompleted = useProgressStore((state) => state.setEntryCompleted)
  return { setWordLearned, setEntryCompleted }
}

export function useProgressCounts() {
  const words = useProgressStore((state) => Object.keys(state.learnedWords).length)
  const entries = useProgressStore((state) => Object.keys(state.completedEntries).length)
  return { words, entries }
}
