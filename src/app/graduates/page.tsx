import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './page.module.css';
import { GRADUATES, findGraduate } from '@/lib/graduates';

export const metadata: Metadata = {
  title: 'Graduates & Certificate Verification | Honing Bible Academy',
  description:
    'Official list of Honing Bible Academy graduates. Verify a certificate by its certificate number.',
};

export default async function GraduatesPage({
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
        <h1 className="text-center">Our Graduates</h1>
        <p className={styles.subtitle}>
          The official register of Honing Bible Academy graduates. Scan the QR
          code on a certificate, or enter its certificate number below, to
          verify it.
        </p>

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

        <h2>Graduate Register</h2>
        <div className={styles.grid}>
          {GRADUATES.map((g) => (
            <article key={g.certificateNumber} className={styles.card}>
              <h3>{g.name}</h3>
              <p>{g.award} — {g.programme}</p>
              <p>Awarded {g.dateAwarded}</p>
              <p className={styles.cert}>{g.certificateNumber}</p>
              <Link
                className={styles.verifyLink}
                href={`/graduates/verify?cert=${encodeURIComponent(g.certificateNumber)}`}
              >
                Verify this certificate →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
