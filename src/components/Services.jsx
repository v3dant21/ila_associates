import React, { useState } from 'react';
import { FileSignature, Landmark, Building2, Store, FileSpreadsheet, Calculator } from 'lucide-react';

const Services = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const services = [
    {
      title: "Income Tax Return (ITR)",
      desc: "Comprehensive ITR filing and planning for individuals and businesses, maximizing returns while ensuring absolute compliance.",
      icon: <FileSignature size={28} />,
      num: "01"
    },
    {
      title: "GST Filing",
      desc: "End-to-end GST support, from initial registration to regular return filing and audit preparation.",
      icon: <Landmark size={28} />,
      num: "02"
    },
    {
      title: "Business Registration",
      desc: "Seamless incorporation services for Private Limited, LLP, and OPC, laying a solid legal foundation for your venture.",
      icon: <Building2 size={28} />,
      num: "03"
    },
    {
      title: "Tax Consultation",
      desc: "Expert tax planning and assistance with firm registrations, ensuring optimal tax structuring.",
      icon: <Store size={28} />,
      num: "04"
    },
    {
      title: "Accounting Services",
      desc: "Accurate bookkeeping, TDS returns, and financial reporting to maintain the financial health of your business.",
      icon: <FileSpreadsheet size={28} />,
      num: "05"
    },
    {
      title: "Financial Advisory",
      desc: "Rigorous statutory audits and strategic financial advisory to guide your business growth and integrity.",
      icon: <Calculator size={28} />,
      num: "06"
    }
  ];

  const styles = {
    section: {
      padding: '120px 40px',
      backgroundColor: 'var(--color-bg)',
      position: 'relative',
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
    },
    header: {
      display: 'flex',
      flexDirection: 'column',
      gap: '24px',
      marginBottom: '80px',
      maxWidth: '800px',
    },
    label: {
      fontSize: '11px',
      letterSpacing: '0.25em',
      color: 'var(--color-primary)',
      textTransform: 'uppercase',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    },
    line: {
      width: '32px',
      height: '1px',
      backgroundColor: 'var(--color-primary)',
    },
    title: {
      fontSize: 'clamp(36px, 4vw, 56px)',
      lineHeight: 1.1,
    },
    em: {
      color: 'var(--color-primary)',
      fontStyle: 'italic',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
      gap: '2px',
      backgroundColor: 'rgba(200, 168, 75, 0.3)',
      border: '1px solid rgba(200, 168, 75, 0.3)',
    },
    card: (isHovered) => ({
      backgroundColor: isHovered ? 'var(--color-bg-secondary)' : 'var(--color-bg)',
      padding: '60px 40px',
      transition: 'all 0.3s ease',
      cursor: 'pointer',
      position: 'relative',
      overflow: 'hidden',
    }),
    cardTop: {
      display: 'flex',
      alignItems: 'center',
      gap: '20px',
      marginBottom: '40px',
    },
    cardNum: {
      fontFamily: 'var(--font-heading)',
      fontSize: '16px',
      color: 'var(--color-primary)',
      opacity: 0.8,
    },
    cardLine: {
      flex: 1,
      height: '1px',
      backgroundColor: 'rgba(200, 168, 75, 0.3)',
    },
    cardIcon: {
      color: 'var(--color-primary)',
    },
    cardTitle: {
      fontSize: '24px',
      marginBottom: '20px',
    },
    cardDesc: {
      fontSize: '15px',
      color: 'var(--color-text-muted)',
      lineHeight: 1.7,
    }
  };

  return (
    <section id="services" style={styles.section}>
      <div style={styles.container}>
        <div style={styles.header}>
          <div style={styles.label}>
            <div style={styles.line}></div>
            <span className="white-patti">Core Competencies</span>
          </div>
          <h2 style={styles.title}>
            Practice <span style={styles.em}>Areas</span>
          </h2>
        </div>

        <div style={{...styles.grid, display: undefined, gridTemplateColumns: undefined}} className="grid-responsive">
          {services.map((service, index) => (
            <div 
              key={index} 
              style={styles.card(hoveredIndex === index)}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div style={styles.cardTop}>
                <span style={styles.cardNum}>{service.num}</span>
                <div style={styles.cardLine}></div>
                <div style={styles.cardIcon}>{service.icon}</div>
              </div>
              <h3 style={styles.cardTitle}>{service.title}</h3>
              <p style={styles.cardDesc}>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
