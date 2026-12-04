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

export default async function ProgressPage() {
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

  const enrollments = user.enrollments;
  const activeCount = enrollments.filter((e) => e.status === 'ACTIVE').length;
  const completedCount = enrollments.filter((e) => e.status === 'COMPLETED').length;
  const averageProgress = enrollments.length
    ? Math.round(enrollments.reduce((sum, e) => sum + Math.min(100, Math.max(0, e.progress)), 0) / enrollments.length)
    : 0;

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Your Learning Progress</h1>

      <div className={styles.overviewCards}>
        <div className={styles.statCard}>
          <span className={styles.statNumber}>{activeCount}</span>
          <span className={styles.statLabel}>Active Courses</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statNumber}>{completedCount}</span>
          <span className={styles.statLabel}>Completed Courses</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statNumber}>{averageProgress}%</span>
          <span className={styles.statLabel}>Average Progress</span>
        </div>
      </div>

      {enrollments.length === 0 ? (
        <p>
          You are not enrolled in any course yet. <Link href="/programmes">Browse the programmes</Link> to get started.
        </p>
      ) : (
        enrollments.map((enrollment) => {
          const course = getCourseBySlug(normalizeCourseId(enrollment.courseId));
          const title = course
            ? course.title.replace(/^\d+\.\s*/, '')
            : enrollment.courseId.replace(/-/g, ' ');
          const progress = Math.min(100, Math.max(0, enrollment.progress));
          return (
            <div key={enrollment.id} className={styles.courseProgress}>
              <h2 style={{ textTransform: 'capitalize' }}>{title}</h2>
              <div className={styles.progressContainer}>
                <div className={styles.progressHeader}>
                  <span>Overall Progress ({enrollment.status})</span>
                  <span className={styles.percentage}>{progress}%</span>
                </div>
                <div className={styles.progressBar}>
                  <div className={styles.progressFill} style={{ width: `${progress}%` }}></div>
                </div>
              </div>
              <div className={styles.actions}>
                <Link href={`/learn/courses/${normalizeCourseId(enrollment.courseId)}`} className="button button-primary">
                  Continue Learning
                </Link>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
