import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCourseBySlug } from '@/lib/courses';
import styles from './page.module.css';

interface Props {
  params: Promise<{
    courseSlug: string;
    lessonSlug: string;
  }>;
}

export default async function LessonPlayer({ params }: Props) {
  const { courseSlug, lessonSlug } = await params;
  const normalizedSlug = courseSlug === 'certificate-in-biblical-studies' ? 'cert-biblical-studies' : courseSlug;
  const course = getCourseBySlug(normalizedSlug);

  if (!course) {
    notFound();
  }

  // Lessons are addressed as "lesson-<moduleId>" from the course syllabus.
  const moduleId = lessonSlug.replace(/^lesson-/, '');
  const mod = course.modules.find((m) => m.id === moduleId);

  if (!mod) {
    notFound();
  }

  return (
    <div className={styles.lessonLayout}>
      <div className={styles.mainPlayer}>
        <div className={styles.header}>
          <Link href={`/learn/courses/${course.slug}`} className={styles.backLink}>
            ← Back to Course
          </Link>
          <h1 className={styles.lessonTitle}>{mod.title}</h1>
        </div>

        <div className={styles.lessonContent}>
          <h2>About This Module</h2>
          <p>{mod.description}</p>
          <p>
            Lesson materials for this module are not available in the portal yet.
            Please contact the Academy if you need access to this module&apos;s materials.
          </p>
        </div>
      </div>
    </div>
  );
}
