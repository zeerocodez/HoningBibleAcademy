'use client';

import { useState } from 'react';
import styles from './page.module.css';

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message'),
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setSent(true);
      } else {
        const text = await res.text();
        setError(text || 'Your message could not be sent. Please try again.');
      }
    } catch {
      setError('Your message could not be sent. Please email us directly at support@honingbibleacademy.org.ng.');
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div>
        <h3 style={{ marginBottom: '0.75rem' }}>Message sent</h3>
        <p>Thank you for writing to us. Our team will reply to the email address you provided.</p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {error && (
        <p role="alert" style={{ color: '#b91c1c', marginBottom: '1rem' }}>{error}</p>
      )}
      <div className={styles.formGroup}>
        <label htmlFor="name">Name</label>
        <input type="text" id="name" name="name" required />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="email">Email</label>
        <input type="email" id="email" name="email" required />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="subject">Subject</label>
        <select id="subject" name="subject" className={styles.select} required defaultValue="">
          <option value="" disabled>Select a topic...</option>
          <option value="course_question">Course Question</option>
          <option value="technical_support">Technical Support</option>
          <option value="billing">Billing Inquiry</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={5} required></textarea>
      </div>

      <button type="submit" className="button button-primary" disabled={loading}>
        {loading ? 'Sending…' : 'Send Message'}
      </button>
    </form>
  );
}
