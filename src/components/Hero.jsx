import React from 'react';
import { ArrowRight, FileText } from 'lucide-react';

const Hero = () => {
  const styles = {
    section: {
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      padding: '120px 40px 80px',
      overflow: 'hidden',
    },
    bgElement: {
      position: 'absolute',
      top: 0,
      right: '-10%',
      width: '60%',
      height: '100%',
      background: 'radial-gradient(circle at center, rgba(212,169,68,0.08) 0%, transparent 70%)',
      zIndex: 0,
    },
    largeLetter: {
      position: 'absolute',
      right: '5%',
      top: '50%',
      transform: 'translateY(-50%)',
      fontFamily: 'var(--font-heading)',
      fontSize: '400px',
      color: 'rgba(212,169,68,0.02)',
      fontWeight: 700,
      lineHeight: 1,
      userSelect: 'none',
      zIndex: 0,
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      width: '100%',
      position: 'relative',
      zIndex: 10,
    },
    label: {
      fontSize: '11px',
      letterSpacing: '0.25em',
      color: 'var(--color-primary)',
      textTransform: 'uppercase',
      marginBottom: '32px',
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
    },
    line: {
      width: '40px',
      height: '1px',
      backgroundColor: 'var(--color-primary)',
    },
    heading: {
      fontSize: 'clamp(32px, 4.5vw, 56px)',
      lineHeight: 1.3,
      marginBottom: '32px',
      maxWidth: '900px',
    },
    em: {
      color: 'var(--color-primary)',
      fontStyle: 'italic',
    },
    description: {
      fontSize: '18px',
      color: 'var(--color-text-muted)',
      maxWidth: '600px',
      lineHeight: 1.8,
      marginBottom: '48px',
    },
    buttonGroup: {
      display: 'flex',
      gap: '20px',
      flexWrap: 'wrap',
    },
    btnPrimary: {
      backgroundColor: 'var(--color-primary)',
      color: 'var(--color-bg)',
      padding: '16px 32px',
      fontSize: '12px',
      letterSpacing: '0.15em',
      textTransform: 'uppercase',
      fontWeight: 600,
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    },
    btnSecondary: {
      backgroundColor: 'transparent',
      color: 'var(--color-text)',
      border: '1px solid rgba(240,232,216,0.2)',
      padding: '16px 32px',
      fontSize: '12px',
      letterSpacing: '0.15em',
      textTransform: 'uppercase',
      fontWeight: 600,
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    },
    statsContainer: {
      display: 'flex',
      gap: '60px',
      marginTop: '80px',
      paddingTop: '40px',
      borderTop: '1px solid rgba(212,169,68,0.1)',
    },
    statBox: {
      display: 'flex',
      flexDirection: 'column',
    },
    statValue: {
      fontFamily: 'var(--font-heading)',
      fontSize: '32px',
      color: 'var(--color-text)',
      fontWeight: 600,
      marginBottom: '4px',
    },
    statLabel: {
      fontSize: '11px',
      color: 'var(--color-text-muted)',
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
    }
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section style={styles.section} className="animate-fade-in hero-section">
      <div style={styles.bgElement}></div>
      <div style={styles.largeLetter} className="bg-letter">I</div>

      <div style={styles.container}>
        <h1 style={styles.label} className="stagger-1">
          <div style={styles.line}></div>
          ILA Associates - Tax Consultants in Noida
        </h1>

        <h2 style={styles.heading} className="stagger-2 hero-heading section-title">
          Tax Consultants & <br />
          <span style={styles.em}>Financial Advisory Services.</span>
        </h2>

        <p style={styles.description} className="stagger-3 description-text">
          ILA Associates is a professional tax and financial consulting firm providing GST filing, income tax return services, accounting, auditing, and business compliance solutions. GST Services in Delhi NCR.
        </p>

        <div style={styles.buttonGroup} className="stagger-4 button-group">
          <button
            style={styles.btnPrimary}
            onClick={() => scrollTo('contact')}
            onMouseOver={e => e.target.style.backgroundColor = 'var(--color-primary-dark)'}
            onMouseOut={e => e.target.style.backgroundColor = 'var(--color-primary)'}
          >
            Book Consultation <ArrowRight size={16} />
          </button>
          <button
            style={styles.btnSecondary}
            onClick={() => scrollTo('services')}
            onMouseOver={e => e.target.style.borderColor = 'var(--color-primary)'}
            onMouseOut={e => e.target.style.borderColor = 'rgba(240,232,216,0.2)'}
          >
            Explore Services <FileText size={16} />
          </button>
        </div>

        <div style={styles.statsContainer} className="stagger-4 stats-container">
          <div style={styles.statBox}>
            <span style={styles.statValue}>100%</span>
            <span style={styles.statLabel}>Compliance Focus</span>
          </div>
          <div style={styles.statBox}>
            <span style={styles.statValue}>Fast</span>
            <span style={styles.statLabel}>Filing Assistance</span>
          </div>
          <div style={styles.statBox}>
            <span style={styles.statValue}>Trusted</span>
            <span style={styles.statLabel}>Tax Advisory</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
