import { useNavigate, useParams } from 'react-router';

import { getCourseEntry, getCourseSentenceSet, getMarkdown, getVerbSet, getWordSet } from '../../shared/content';
import { useProgressActions } from '../../shared/db';
import { t } from '../../shared/i18n';
import { Button, Card, Markdown, MessagePage, PageHeader } from '../../shared/ui';
import { WriteSession } from '../write/WriteSession';
import { MatchSession } from '../match/MatchSession';
import { PhraseSession } from '../phrases/PhraseSession';
import { StudySession } from '../study/StudySession';
import { useVerbQuestions } from '../verbs/useVerbQuestions';
import { VerbSession } from '../verbs/VerbSession';

// Back navigation returns to main Course page
const back = { to: '/course', label: t.course.backToList };

// Entry data not found
const notFound = (
  <MessagePage back={back} icon="🧐" title={t.course.notFoundTitle}>
    {t.course.notFoundBody}
  </MessagePage>
);

// Entry data found, but it had no content
const empty = (
  <MessagePage back={back} icon="🌱" title={t.session.emptyTitle}>
    {t.session.emptyBody}
  </MessagePage>
);

// Renders the content of a Course entry, which can be a lesson or exercise
export function CourseEntryPage () {
  const { entryId = '' } = useParams();
  const entry = getCourseEntry(entryId);
  const { setEntryCompleted } = useProgressActions();
  const navigate = useNavigate();

  // Marks the entry as completed and returns to the main Course page
  function complete () {
    setEntryCompleted(entryId, true);
    navigate(back.to);
  };

  // The entry data associated to entryId was not found
  if (!entry) {
    return notFound;
  }

  // The entry is a grammar lesson, which renders markdown
  if (entry.type === 'grammar-lesson') {
    const markdown = getMarkdown('course/lessons', entry.id);
  
    // Markdown associated to the entry was not found
    if (!markdown) {
      return notFound;
    }
  
    // Render markdown
    return (
      <>
        <PageHeader back={back} />
        <Card>
          <Markdown>{markdown}</Markdown>
        </Card>
        <div className="mt-6">
          <Button onClick={complete}>{t.course.complete}</Button>
        </div>
      </>
    );
  }

  // The entry is a phrase exercise, which means building phrases word-by-word
  if (entry.type === 'grammar-phrases') {
    const set = getCourseSentenceSet(entry.sentenceSetId);

    // Set associated to the entry not found or it had no sentences
    if (!set || set.sentences.length === 0) {
      return empty;
    }

    // Render a phrase-builder exercise
    return <PhraseSession set={set} back={back} onFinish={complete} />;
  }

  // The entry is a verb "tenses" exercise, which means practicing different bases and tenses
  if (entry.type === 'grammar-verbs') {
    const verbs = entry.verbSetIds.flatMap((id) => getVerbSet(id)?.verbs ?? []);
    /* eslint-disable react-hooks/rules-of-hooks */
    const questions = useVerbQuestions(verbs, entry.forms, entry.questionCount);
    
    if (questions.length === 0) {
      return empty;
    }

    return <VerbSession questions={questions} back={back} onFinish={complete} />;
  }

  // If none of the above, then it's a vocabulary exercise, which has three different variants
  const words = getWordSet(entry.wordSetId)?.words ?? [];

  // There were no vocabulary words associated to the entry
  if (words.length === 0) {
    return empty;
  }

  switch (entry.type) {
    case 'vocabulary-study':
      // Flashcards to study vocabulary
      return <StudySession words={words} back={back} onFinish={complete} />;
    case 'vocabulary-write':
      // Free hand drawing to practice writing the vocabulary
      return <WriteSession words={words} back={back} onFinish={complete} />;
    case 'vocabulary-match':
      // Match session to choose the correct translation to/from Japanese
      return <MatchSession words={words} back={back} onFinish={complete} />;
  }
}
