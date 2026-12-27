import { useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { getVocabularyGroup } from '../../shared/content'
import { useProgressStore } from '../../shared/db'
import { t } from '../../shared/i18n'
import { MessagePage } from '../../shared/ui'
import { WriteSession } from './WriteSession'

type VocabularyWritePageProps = {
  mode: 'all' | 'unlearned'
}

export function VocabularyWritePage({ mode }: VocabularyWritePageProps) {
  const { groupId = '' } = useParams()
  const group = getVocabularyGroup(groupId)
  const navigate = useNavigate()
  const [words] = useState(() => {
    if (!group) return []
    if (mode === 'all') return group.words
    const { learnedWords } = useProgressStore.getState()
    return group.words.filter((word) => !learnedWords[word.id])
  })

  if (!group) {
    return (
      <MessagePage back={{ to: '/vocabulary', label: t.vocabulary.backToList }} icon="🧐" title={t.vocabulary.notFoundTitle}>
        {t.vocabulary.notFoundBody}
      </MessagePage>
    )
  }

  const back = { to: `/vocabulary/${group.id}`, label: t.vocabulary.backToGroup }

  if (words.length === 0) {
    return (
      <MessagePage back={back} icon="🎉" title={t.session.allLearnedTitle}>
        {t.session.allLearnedBody}
      </MessagePage>
    )
  }

  return <WriteSession words={words} back={back} onFinish={() => navigate(back.to)} />
}
