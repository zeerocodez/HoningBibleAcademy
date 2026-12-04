import PageHero from '@/components/PageHero';
import styles from './page.module.css';
import ContactForm from './ContactForm';

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact Us" imageSrc="/aaron-burden-TNlHf4m4gpI-unsplash.jpg" />
      <main className="container section">
        <div className={styles.contactContainer}>
          <div className={styles.header}>
            <p className={styles.subtitle}>
              Have a question about a course or need technical support? We'd love to hear from you.
            </p>
          </div>

          <div className={styles.grid}>
            <div className={styles.infoSection}>
              <h2>Get in Touch</h2>
              <p>Fill out the form and our team will get back to you within 24-48 hours.</p>
              
              <div className={styles.contactDetails}>
                <div className={styles.detailItem}>
                  <strong>Email:</strong>
                  <span>support@honingbibleacademy.org.ng</span>
                </div>
                <div className={styles.detailItem}>
                  <strong>Office Hours:</strong>
                  <span>Monday - Friday, 9am - 5pm GMT</span>
                </div>
              </div>
            </div>

            <div className={styles.formSection}>
              <ContactForm />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
