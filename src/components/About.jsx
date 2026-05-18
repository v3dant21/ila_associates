import React from 'react';

const About = () => {
  const styles = {
    section: {
      padding: '120px 40px',
      position: 'relative',
      overflow: 'hidden',
      backgroundColor: 'var(--color-bg)',
    },
    largeLetter: {
      position: 'absolute',
      top: '0',
      right: '10%',
      fontFamily: 'var(--font-heading)',
      fontSize: '220px',
      color: 'rgba(212,169,68,0.015)',
      fontWeight: 700,
      lineHeight: 1,
      userSelect: 'none',
      zIndex: 0,
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
      gap: '80px',
      alignItems: 'center',
      position: 'relative',
      zIndex: 10,
    },
    label: {
      fontSize: '11px',
      letterSpacing: '0.25em',
      color: 'var(--color-primary)',
      textTransform: 'uppercase',
      marginBottom: '24px',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    },
    line: {
      width: '32px',
      height: '1px',
      backgroundColor: 'var(--color-primary)',
    },
    heading: {
      fontSize: 'clamp(36px, 5vw, 64px)',
      lineHeight: 1.1,
      marginBottom: '32px',
    },
    em: {
      color: 'var(--color-primary)',
      fontStyle: 'italic',
    },
    text: {
      fontSize: '16px',
      color: 'var(--color-text-muted)',
      lineHeight: 1.8,
      marginBottom: '24px',
    },
    card: {
      border: '1px solid var(--color-primary)',
      padding: '48px',
      backgroundColor: 'var(--color-bg-secondary)',
    },
    cardName: {
      fontSize: '32px',
      color: 'var(--color-text)',
      marginBottom: '8px',
    },
    cardCreds: {
      fontSize: '14px',
      color: 'var(--color-primary)',
      letterSpacing: '0.1em',
      marginBottom: '32px',
      fontWeight: 500,
    },
    cardLine: {
      height: '1px',
      background: 'linear-gradient(90deg, var(--color-primary), transparent)',
      marginBottom: '32px',
    },
    expertiseGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '24px',
    },
    expertiseItem: {
      display: 'flex',
      flexDirection: 'column',
      gap: '4px',
    },
    expertiseTitle: {
      fontSize: '18px',
      color: 'var(--color-text)',
    },
    expertiseDesc: {
      fontSize: '12px',
      color: 'var(--color-text-muted)',
      letterSpacing: '0.05em',
    }
  };

  return (
    <section id="about" style={styles.section}>
      <div style={styles.largeLetter}>A</div>
      <div style={{...styles.container, gridTemplateColumns: undefined, gap: undefined}} className="grid-2col">
        <div>
          <div style={styles.label}>
            <div style={styles.line}></div>
            <span className="white-patti">About The Consultant</span>
          </div>
          <h2 style={styles.heading} className="section-title">
            Unwavering Dedication to <br />
            <span style={styles.em}>Financial Integrity.</span>
          </h2>
          <p style={styles.text}>
            Led by Afsar Ali, ILA ASSOCIATES was built on a singular belief: that the highest form of financial service is giving clients the clarity to make their most important decisions with absolute confidence.
          </p>
          <p style={styles.text}>
            We provide comprehensive guidance across income tax, GST compliance, firm registration, and rigorous auditing practices. Our commitment is not just to compliance, but to fostering long-term, trusted partnerships that safeguard your financial future.
          </p>
        </div>

        <div style={styles.card}>
          <h3 style={styles.cardName}>Afsar Ali</h3>
          <div style={styles.cardCreds}>B.Com, M.Com, CS Exec, IFRS, LLB</div>
          <div style={styles.cardLine}></div>
          
          <div style={styles.expertiseGrid}>
            <div style={styles.expertiseItem}>
              <span style={styles.expertiseTitle}>Taxation</span>
              <span style={styles.expertiseDesc}>Strategic Planning</span>
            </div>
            <div style={styles.expertiseItem}>
              <span style={styles.expertiseTitle}>Corporate</span>
              <span style={styles.expertiseDesc}>Legal Compliance</span>
            </div>
            <div style={styles.expertiseItem}>
              <span style={styles.expertiseTitle}>Audit</span>
              <span style={styles.expertiseDesc}>Statutory & Internal</span>
            </div>
            <div style={styles.expertiseItem}>
              <span style={styles.expertiseTitle}>Advisory</span>
              <span style={styles.expertiseDesc}>Business Structuring</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
