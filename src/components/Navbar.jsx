import React, { useState, useEffect } from 'react';
import { Menu, X, Scale } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const styles = {
    nav: {
      position: 'fixed',
      top: 0,
      width: '100%',
      zIndex: 50,
      transition: 'all 0.3s ease',
      backgroundColor: isScrolled ? 'rgba(61, 63, 67, 0.95)' : 'transparent',
      backdropFilter: isScrolled ? 'blur(10px)' : 'none',
      borderBottom: isScrolled ? '1px solid var(--color-primary)' : '1px solid transparent',
      padding: isScrolled ? '15px 40px' : '25px 40px',
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    logoContainer: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      cursor: 'pointer',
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
      fontSize: '72px',
      fontWeight: 800,
      letterSpacing: '0.02em',
      background: 'linear-gradient(90deg, #FFFFFF 30%, var(--color-primary) 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      lineHeight: 1.1,
      textShadow: '0 4px 12px rgba(200, 168, 75, 0.2)',
    },
    logoSub: {
      fontSize: '28px',
      letterSpacing: '0.15em',
      color: 'var(--color-primary)',
      textTransform: 'uppercase',
    },
    links: {
      display: 'flex',
      gap: '30px',
      alignItems: 'center',
    },
    link: {
      fontSize: '15px',
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      color: 'var(--color-text)',
      fontWeight: 500,
      cursor: 'pointer',
      transition: 'color 0.2s',
    },
    cta: {
      backgroundColor: 'transparent',
      border: '1px solid var(--color-primary)',
      color: 'var(--color-primary)',
      padding: '10px 24px',
      fontSize: '13px',
      letterSpacing: '0.15em',
      textTransform: 'uppercase',
      fontWeight: 600,
    },
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.container} className="nav-container">
        <div style={styles.logoContainer} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <Scale style={styles.logoIcon} size={42} />
          <div style={styles.logoTextContainer}>
            <h1 style={styles.logoMain} className="logo-main">ILA ASSOCIATES</h1>
            <span style={styles.logoSub} className="logo-sub">Tax Consultation Firm</span>
          </div>
        </div>

        <div className="desktop-links" style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
          <span style={styles.link} onClick={() => scrollTo('services')} onMouseOver={e => e.target.style.color = 'var(--color-primary)'} onMouseOut={e => e.target.style.color = 'var(--color-text)'}>Services</span>
          <span style={styles.link} onClick={() => scrollTo('about')} onMouseOver={e => e.target.style.color = 'var(--color-primary)'} onMouseOut={e => e.target.style.color = 'var(--color-text)'}>About Firm</span>
          <span style={styles.link} onClick={() => scrollTo('trust')} onMouseOver={e => e.target.style.color = 'var(--color-primary)'} onMouseOut={e => e.target.style.color = 'var(--color-text)'}>Why Us</span>
          <button 
            style={styles.cta} 
            onClick={() => scrollTo('contact')}
            onMouseOver={e => {
              e.target.style.backgroundColor = 'var(--color-primary)';
              e.target.style.color = 'var(--color-bg)';
            }}
            onMouseOut={e => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = 'var(--color-primary)';
            }}
          >
            Client Portal
          </button>
        </div>
        
        <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(true)}>
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <button className="mobile-menu-close" onClick={() => setMobileMenuOpen(false)}>
          <X size={32} />
        </button>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '60px' }}>
          <span className="mobile-menu-link" onClick={() => { scrollTo('services'); setMobileMenuOpen(false); }}>Services</span>
          <span className="mobile-menu-link" onClick={() => { scrollTo('about'); setMobileMenuOpen(false); }}>About Firm</span>
          <span className="mobile-menu-link" onClick={() => { scrollTo('trust'); setMobileMenuOpen(false); }}>Why Us</span>
          <button 
            style={{...styles.cta, width: '100%', marginTop: '20px'}} 
            onClick={() => { scrollTo('contact'); setMobileMenuOpen(false); }}
          >
            Client Portal
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
