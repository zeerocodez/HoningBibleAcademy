
export default function TermsPage() {
  return (
    <>
      <main className="container section" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ marginBottom: '2rem' }}>Terms of Service</h1>
        <div style={{ color: 'var(--color-text-light)', lineHeight: '1.6' }}>
          <p style={{ marginBottom: '1rem' }}>
            <em>Last updated: 4 December 2026</em>
          </p>
          <p style={{ marginBottom: '1.5rem' }}>
            These Terms of Service govern your use of the Honing Bible Academy website and student portal.
            By creating an account or using this platform, you agree to these terms.
          </p>

          <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>1. Accounts</h2>
          <p style={{ marginBottom: '1.5rem' }}>
            You may register with your name, email address and a password, or sign in with Google.
            You are responsible for keeping your login details confidential and for activity under your account.
            Admission to a programme is completed through the Academy&apos;s official application process;
            creating a portal account on its own does not guarantee admission to any programme.
          </p>

          <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>2. Course Access and Intellectual Property</h2>
          <p style={{ marginBottom: '1.5rem' }}>
            Where you are enrolled in a course, the Academy grants you personal access to its materials for your
            own study. Course materials, library resources and site content remain the property of Honing Bible
            Academy or their respective authors. You may not copy, redistribute, resell or share your account
            access with others.
          </p>

          <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>3. Fees and Refunds</h2>
          <p style={{ marginBottom: '1.5rem' }}>
            Programme fees and any applicable refund terms are communicated during the admission process,
            which is handled through the Academy&apos;s official application form and office. This website does
            not process payments. To ask about a fee or request a refund, contact the Academy through the
            contact page.
          </p>

          <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>4. Acceptable Use</h2>
          <p style={{ marginBottom: '1.5rem' }}>
            Do not misuse the platform, attempt to access another person&apos;s account, or disrupt the service.
            The Academy may suspend accounts that breach these terms.
          </p>

          <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>5. Changes to These Terms</h2>
          <p style={{ marginBottom: '1.5rem' }}>
            The Academy may update these terms from time to time. The current version will always be posted on
            this page with its revision date.
          </p>
        </div>
      </main>
    </>
  );
}
