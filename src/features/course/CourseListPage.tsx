import { getCourseEntries } from '../../shared/content';
import { t } from '../../shared/i18n';
import { PageHeader } from '../../shared/ui';
import { CourseEntryRow } from './CourseEntryRow';

// Renders the main page of the Course
export function CourseListPage() {
  return (
    <>
      <PageHeader title={t.sections.course} description={t.course.intro} />
      <ol className="space-y-3">
        {getCourseEntries().map((entry) => (
          <CourseEntryRow key={entry.id} entry={entry} />
        ))}
      </ol>
    </>
  );
}
