import React from 'react';
import { Scale } from 'lucide-react';

const Footer = () => {
  const styles = {
    footer: {
      backgroundColor: 'var(--color-footer-bg)',
      padding: '80px 40px 40px',
      borderTop: '1px solid rgba(212,169,68,0.1)',
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '60px',
      marginBottom: '80px',
    },
    logoContainer: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      marginBottom: '20px',
    },
    logoIcon: {
      color: 'var(--color-primary)',
    },
    logoTextContainer: {
      display: 'flex',
      flexDirection: 'column',
    },
    logoMain: {
      fontFamily: 'var(--font-heading)',
      fontSize: '56px',
      fontWeight: 800,
      letterSpacing: '0.02em',
      background: 'linear-gradient(90deg, #FFFFFF 30%, var(--color-primary) 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      lineHeight: 1.1,
      textShadow: '0 4px 12px rgba(200, 168, 75, 0.2)',
    },
    logoSub: {
      fontSize: '18px',
      letterSpacing: '0.15em',
      color: 'var(--color-primary)',
      textTransform: 'uppercase',
    },
    colTitle: {
      fontSize: '14px',
      letterSpacing: '0.2em',
      color: 'var(--color-text)',
      textTransform: 'uppercase',
      marginBottom: '24px',
      fontWeight: 600,
    },
    links: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
    },
    link: {
      fontSize: '16px',
      color: 'var(--color-text-muted)',
      transition: 'color 0.2s',
      cursor: 'pointer',
    },
    bottom: {
      borderTop: '1px solid rgba(212,169,68,0.1)',
      paddingTop: '40px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '20px',
      fontSize: '12px',
      color: 'var(--color-text-muted)',
    }
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer style={styles.footer}>
      <div style={{...styles.container, gridTemplateColumns: undefined}} className="footer-grid">
        <div>
          <div style={styles.logoContainer}>
            <Scale style={styles.logoIcon} size={42} />
            <div style={styles.logoTextContainer}>
              <span style={styles.logoMain} className="logo-main">ILA ASSOCIATES</span>
              <span style={styles.logoSub} className="logo-sub">Tax Consultation Firm</span>
            </div>
          </div>
          <p style={{ fontSize: '14px', color: 'var(--color-text-muted)', lineHeight: 1.7, marginTop: '20px' }}>
            Delivering strategic compliance and specialized tax consulting for individuals and businesses.
          </p>
        </div>

        <div>
          <div style={styles.colTitle}>Services</div>
          <div style={styles.links}>
            <span style={styles.link} onClick={() => scrollTo('services')}>Income Tax Filing</span>
            <span style={styles.link} onClick={() => scrollTo('services')}>GST Registration</span>
            <span style={styles.link} onClick={() => scrollTo('services')}>Company Formation</span>
            <span style={styles.link} onClick={() => scrollTo('services')}>Audit & Accounting</span>
          </div>
        </div>

        <div>
          <div style={styles.colTitle}>Firm</div>
          <div style={styles.links}>
            <span style={styles.link} onClick={() => scrollTo('about')}>About Us</span>
            <span style={styles.link} onClick={() => scrollTo('trust')}>Our Principles</span>
            <span style={styles.link} onClick={() => scrollTo('contact')}>Contact</span>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={styles.bottom}>
          <div>&copy; {new Date().getFullYear()} ILA ASSOCIATES. All rights reserved.</div>
          <div style={{ display: 'flex', gap: '24px' }}>
            <span style={styles.link}>Privacy Policy</span>
            <span style={styles.link}>Terms of Service</span>
            <span style={styles.link}>Disclaimer</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
