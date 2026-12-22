import type { Metadata } from 'next';
import Link from 'next/link';
import styles from '../page.module.css';
import { findGraduate } from '@/lib/graduates';

export const metadata: Metadata = {
  title: 'Certificate Verification | Honing Bible Academy',
  description: 'Verify a Honing Bible Academy certificate by its certificate number.',
};

export default async function VerifyCertificatePage({
  searchParams,
}: {
  searchParams: Promise<{ cert?: string }>;
}) {
  const { cert } = await searchParams;
  const query = cert?.trim() ?? '';
  const match = query ? findGraduate(query) : undefined;

  return (
    <main className="container section">
      <div className={styles.wrap}>
        <h1 className="text-center">Certificate Verification</h1>
        <p className={styles.subtitle}>Honing Bible Academy — official graduate register</p>

        <section className={styles.searchCard} aria-label="Verify a certificate">
          <h2>Verify a Certificate</h2>
          <form method="get" action="/graduates/verify" className={styles.searchRow}>
            <input
              type="text"
              name="cert"
              defaultValue={query}
              placeholder="Certificate number, e.g. HBA/DIP/26/030"
              aria-label="Certificate number"
              required
            />
            <button type="submit">Verify</button>
          </form>
          <p className={styles.hint}>
            The certificate number is printed at the top right of every
            Honing Bible Academy certificate.
          </p>
        </section>

        {query && match && (
          <section className={styles.verified} aria-label="Verification result">
            <h2>✓ Certificate Verified</h2>
            <p>
              This certificate is genuine and appears in the official Honing
              Bible Academy graduate register.
            </p>
            <dl className={styles.details}>
              <div><dt>Graduate</dt><dd>{match.name}</dd></div>
              <div><dt>Award</dt><dd>{match.award}</dd></div>
              <div><dt>Programme</dt><dd>{match.programme}</dd></div>
              <div><dt>Date Awarded</dt><dd>{match.dateAwarded}</dd></div>
              <div><dt>Certificate Number</dt><dd>{match.certificateNumber}</dd></div>
            </dl>
          </section>
        )}

        {query && !match && (
          <section className={styles.notFound} aria-label="Verification result">
            <h2>Certificate Not Found</h2>
            <p>
              No graduate with certificate number <strong>{query}</strong>{' '}
              appears in our register. Please check the number and try again,
              or contact the Academy if you believe this is an error.
            </p>
          </section>
        )}

        <p className="text-center">
          <Link href="/graduates">View the full graduate register →</Link>
        </p>
      </div>
    </main>
  );
}
