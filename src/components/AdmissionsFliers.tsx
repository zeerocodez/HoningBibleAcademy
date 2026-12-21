import { APPLICATION_FORM_URL } from '@/lib/constants';
import styles from './AdmissionsFliers.module.css';
import { FLIER_2026_2027, FLIER_APPLY_TODAY } from '@/lib/admissions-fliers-data';

const fliers = [
  {
    src: FLIER_2026_2027,
    width: 757,
    height: 1010,
    alt: 'Honing Bible Academy 2026/2027 admissions now open — Bachelor, Master and Doctoral theological degrees online. Study the Word, fulfil your calling.',
  },
  {
    src: FLIER_APPLY_TODAY,
    width: 760,
    height: 791,
    alt: 'Honing Bible Academy admissions now open — earn your theological degree online from the comfort of your home. Bachelor’s, Master’s and Doctoral degrees. Apply today.',
  },
];

export default function AdmissionsFliers() {
  return (
    <section className={styles.section} aria-labelledby="admissions-fliers-heading">
      <div className="container">
        <div className={styles.header}>
          <span className={styles.eyebrow}>2026/2027 Admissions</span>
          <h2 id="admissions-fliers-heading" className={styles.title}>Admissions Now Open</h2>
          <p className={styles.subtitle}>
            Earn your theological degree online from the comfort of your home —
            Bachelor’s, Master’s and Doctoral programmes. <strong>Application fee is FREE.</strong> Tap a flier to apply.
          </p>
        </div>
        <div className={styles.grid}>
          {fliers.map((flier) => (
            <a
              key={flier.alt}
              href={APPLICATION_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.card}
              aria-label="Apply for admission to Honing Bible Academy (opens application form)"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={flier.src}
                alt={flier.alt}
                width={flier.width}
                height={flier.height}
                loading="lazy"
                className={styles.image}
              />
              <span className={styles.cta}>Apply Now ↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
