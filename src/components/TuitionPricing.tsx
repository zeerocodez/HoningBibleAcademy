import { APPLICATION_FORM_URL } from '@/lib/constants';
import styles from './TuitionPricing.module.css';

const programmes = [
  { name: "Bachelor's Degree", price: '₦150,000', discounted: '₦120,000', save: '₦30,000' },
  { name: "Master's Degree", price: '₦250,000', discounted: '₦200,000', save: '₦50,000' },
  { name: 'Doctoral Degree', price: '₦350,000', discounted: '₦280,000', save: '₦70,000' },
];

export default function TuitionPricing() {
  return (
    <section className={styles.section} aria-labelledby="tuition-heading">
      <div className="container">
        <div className={styles.header}>
          <span className={styles.eyebrow}>Tuition</span>
          <h2 id="tuition-heading" className={styles.title}>Programme Fees</h2>
          <p className={styles.subtitle}>
            <strong>Application fee: FREE.</strong> Register within one month and receive a <strong>20% tuition discount</strong>.
          </p>
        </div>
        <div className={styles.grid}>
          {programmes.map((programme) => (
            <article key={programme.name} className={styles.card}>
              <h3 className={styles.name}>{programme.name}</h3>
              <p className={styles.regular}>
                Regular tuition <s>{programme.price}</s>
              </p>
              <p className={styles.discounted}>{programme.discounted}</p>
              <p className={styles.note}>
                with 20% discount — you save {programme.save}
              </p>
              <a
                href={APPLICATION_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.cta}
              >
                Apply Now ↗
              </a>
            </article>
          ))}
        </div>
        <p className={styles.footnote}>
          Application fee is free. 20% discount applies when you register within one month. Fees shown in Nigerian naira (₦).
        </p>
      </div>
    </section>
  );
}
