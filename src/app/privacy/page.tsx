
export default function PrivacyPage() {
  return (
    <>
      <main className="container section" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ marginBottom: '2rem' }}>Privacy Policy</h1>
        <div style={{ color: 'var(--color-text-light)', lineHeight: '1.6' }}>
          <p style={{ marginBottom: '1rem' }}>
            <em>Last updated: 4 December 2026</em>
          </p>
          <p style={{ marginBottom: '1.5rem' }}>
            This Privacy Policy describes how Honing Bible Academy collects, uses, and protects your personal
            information when you use this website and student portal.
          </p>

          <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>1. Information We Collect</h2>
          <p style={{ marginBottom: '1.5rem' }}>
            When you create an account we collect your name and email address, and a securely hashed version of
            your password. If you sign in with Google, we receive your name and email address from Google.
            We also keep records of your course enrollments and course progress. Learning journal entries are
            stored on your own device, not on our servers. If you contact us through the contact form, we
            receive the name, email address and message you send. Programme applications are submitted through
            our official application form, and the information you provide there is used for admission purposes.
          </p>

          <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>2. How We Use Your Information</h2>
          <p style={{ marginBottom: '1.5rem' }}>
            We use your information to operate your account, provide access to your enrolled courses and the
            digital library, track your learning progress, respond to your messages, and send administrative
            emails about your enrollment. We do not sell your personal information.
          </p>

          <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>3. Data Security</h2>
          <p style={{ marginBottom: '1.5rem' }}>
            Passwords are stored only as secure hashes, never in plain text. Access to student records is
            restricted to authorised Academy administrators. No method of transmission or storage is completely
            secure, but we take reasonable steps to protect your information.
          </p>

          <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>4. Your Choices</h2>
          <p style={{ marginBottom: '1.5rem' }}>
            You can update your profile name from your account page and change your password at any time.
            To ask about the personal information we hold about you, or to request its correction or deletion,
            contact us at support@honingbibleacademy.org.ng or through the contact page.
          </p>
        </div>
      </main>
    </>
  );
}
