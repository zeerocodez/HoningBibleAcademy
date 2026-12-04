import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import { getCourseBySlug } from '@/lib/courses';
import Link from 'next/link';
import styles from './page.module.css';

function normalizeCourseId(courseId: string) {
  return courseId === 'certificate-in-biblical-studies' ? 'cert-biblical-studies' : courseId;
}

export default async function StudentDashboard() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    redirect('/login');
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: { enrollments: { orderBy: { createdAt: 'desc' } } },
  });

  if (!user) {
    redirect('/login');
  }

  const enrolled = user.enrollments.map((enrollment) => {
    const course = getCourseBySlug(normalizeCourseId(enrollment.courseId));
    return { enrollment, course };
  });

  return (
    <div className={styles.dashboard}>
      <h1 className={styles.pageTitle}>Student Dashboard</h1>

      <section className={styles.section}>
        <h2>Continue Learning</h2>
        {enrolled.length === 0 ? (
          <div className={styles.emptyState}>
            <p>You are not enrolled in any course yet.</p>
            <Link href="/programmes" className="button button-primary">Browse Programmes</Link>
          </div>
        ) : (
          <div className={styles.courseGrid}>
            {enrolled.map(({ enrollment, course }) => {
              const title = course
                ? course.title.replace(/^\d+\.\s*/, '')
                : enrollment.courseId.replace(/-/g, ' ');
              const progress = Math.min(100, Math.max(0, enrollment.progress));
              return (
                <div key={enrollment.id} className={styles.courseCard}>
                  <div className={styles.cardHeader}>
                    <h3 style={{ textTransform: 'capitalize' }}>{title}</h3>
                    <span className={styles.progress}>{progress}% Complete</span>
                  </div>
                  <div className={styles.progressBar}>
                    <div className={styles.progressFill} style={{ width: `${progress}%` }}></div>
                  </div>
                  <div className={styles.cardFooter}>
                    <p>Status: <strong>{enrollment.status}</strong></p>
                    <Link href={`/learn/courses/${normalizeCourseId(enrollment.courseId)}`} className="button button-primary">
                      Open Course
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <div className={styles.twoColumn}>
        <section className={styles.section}>
          <h2>Learning Journal</h2>
          <div className={styles.emptyState}>
            <p>Record reflections on what you are learning. Entries are private and stored on this device.</p>
            <Link href="/learn/journal" className="button button-secondary">Open Learning Journal</Link>
          </div>
        </section>

        <section className={styles.section}>
          <h2>Digital Library</h2>
          <div className={styles.emptyState}>
            <p>Browse the Academy&apos;s e-books, commentaries and study resources.</p>
            <Link href="/learning/library" className="button button-secondary">Open the Library</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
