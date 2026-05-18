import React from 'react';

const TrustFeatures = () => {
  const principles = [
    {
      title: "Precision",
      desc: "Every engagement is executed with meticulous attention to accuracy. We do not cut corners — ever."
    },
    {
      title: "Professionalism",
      desc: "Our advice is unbiased, unencumbered, and entirely in service of your financial and legal compliance."
    },
    {
      title: "Longevity",
      desc: "We build relationships across decades, not just single engagements. Your success is our primary metric."
    },
    {
      title: "Discretion",
      desc: "Total confidentiality is the foundation of trust in financial advisory. We guard your information absolutely."
    }
  ];

  const styles = {
    section: {
      padding: '80px 40px',
      backgroundColor: 'var(--color-bg-secondary)',
      borderTop: '1px solid var(--color-primary)',
      borderBottom: '1px solid var(--color-primary)',
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
    },
    header: {
      fontSize: '11px',
      letterSpacing: '0.25em',
      color: 'var(--color-primary)',
      textTransform: 'uppercase',
      marginBottom: '48px',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    },
    line: {
      width: '32px',
      height: '1px',
      backgroundColor: 'var(--color-primary)',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
      gap: '40px',
    },
    itemLine: {
      width: '32px',
      height: '2px',
      backgroundColor: 'var(--color-primary)',
      marginBottom: '20px',
    },
    title: {
      fontFamily: 'var(--font-heading)',
      fontSize: '24px',
      fontWeight: 600,
      color: 'var(--color-text)',
      marginBottom: '12px',
    },
    desc: {
      fontSize: '14px',
      color: 'var(--color-text-muted)',
      lineHeight: 1.7,
    }
  };

  return (
    <section id="trust" style={styles.section}>
      <div style={styles.container}>
        <div style={styles.header}>
          <div style={styles.line}></div>
          <span className="white-patti">Our Principles</span>
        </div>
        
        <div style={{...styles.grid, gridTemplateColumns: undefined}} className="grid-responsive">
          {principles.map((p, i) => (
            <div key={i}>
              <div style={styles.itemLine}></div>
              <h3 style={styles.title}>{p.title}</h3>
              <p style={styles.desc}>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustFeatures;
