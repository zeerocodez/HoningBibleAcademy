import Link from 'next/link';
import { courses, getCourseBySlug } from '@/lib/courses';
import { notFound } from 'next/navigation';
import styles from './page.module.css';

export function generateStaticParams() {
  return courses.map((course) => ({
    courseSlug: course.slug,
  }));
}

interface Props {
  params: Promise<{
    courseSlug: string;
  }>;
}

export default async function CourseOverview({ params }: Props) {
  const { courseSlug } = await params;
  const normalizedSlug = courseSlug === 'certificate-in-biblical-studies' ? 'cert-biblical-studies' : courseSlug;
  const course = getCourseBySlug(normalizedSlug);

  if (!course) {
    notFound();
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Link href="/learn" className={styles.backLink}>← Back to Dashboard</Link>
        <h1>{course.title}</h1>
        <p className={styles.description}>Welcome to the course! Below is the syllabus as published by the Academy. Your personal progress is tracked on your dashboard and progress pages.</p>
      </div>

      <div className={styles.modules}>
        <h2>Course Modules</h2>
        {course.modules.length === 0 ? (
          <p>The module outline for this course has not been published here yet. Please check back, or contact the Academy for the current syllabus.</p>
        ) : (
        <div className={styles.moduleList}>
          {course.modules.map((mod, index) => (
            <div key={mod.id} className={styles.moduleCard}>
              <div className={styles.moduleInfo}>
                <span className={styles.moduleNumber}>Module {index + 1}</span>
                <h3>{mod.title}</h3>
                <p>{mod.description}</p>
              </div>
              <div className={styles.moduleAction}>
                <Link 
                  href={`/learn/courses/${course.slug}/lessons/lesson-${mod.id}`}
                  className="button button-primary"
                >
                  {index === 0 ? 'Start Module' : 'Locked'}
                </Link>
              </div>
            </div>
          ))}
        </div>
        )}
      </div>
    </div>
  );
}
