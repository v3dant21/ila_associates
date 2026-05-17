import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const styles = {
    section: {
      padding: '80px 40px',
      backgroundColor: 'var(--color-bg)',
      position: 'relative',
    },
    bgLetter: {
      position: 'absolute',
      top: 0,
      right: '5%',
      fontFamily: 'var(--font-heading)',
      fontSize: '200px',
      color: 'rgba(212,169,68,0.02)',
      fontWeight: 700,
      lineHeight: 1,
      userSelect: 'none',
      zIndex: 0,
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      position: 'relative',
      zIndex: 10,
    },
    headerLabel: {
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
      fontFamily: 'var(--font-heading)',
      fontSize: 'clamp(36px, 5vw, 64px)',
      fontWeight: 600,
      color: 'var(--color-text)',
      lineHeight: 1.05,
      maxWidth: '700px',
      marginBottom: '60px',
    },
    em: {
      color: 'var(--color-primary)',
      fontStyle: 'italic',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1.5fr',
      gap: '80px',
      alignItems: 'start',
    },
    infoSection: {
      marginBottom: '48px',
    },
    infoLabel: {
      fontSize: '10px',
      letterSpacing: '0.2em',
      color: 'var(--color-primary-dark)',
      textTransform: 'uppercase',
      marginBottom: '16px',
    },
    infoLine: {
      height: '1px',
      width: '32px',
      backgroundColor: 'var(--color-primary)',
      marginBottom: '20px',
    },
    infoText: {
      fontSize: '14px',
      color: 'var(--color-text-muted)',
      lineHeight: 2,
    },
    linkText: {
      color: 'var(--color-primary)',
      textDecoration: 'none',
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '24px',
    },
    inputGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '20px',
    },
    inputGroup: {
      display: 'flex',
      flexDirection: 'column',
    },
    label: {
      display: 'block',
      fontSize: '10px',
      letterSpacing: '0.2em',
      color: 'var(--color-primary-dark)',
      textTransform: 'uppercase',
      marginBottom: '8px',
    },
    input: {
      width: '100%',
      padding: '14px 16px',
      backgroundColor: 'var(--color-primary-bg)',
      border: '1px solid rgba(212,169,68,0.2)',
      color: 'var(--color-text)',
      fontSize: '14px',
      outline: 'none',
      fontFamily: 'var(--font-body)',
      transition: 'border-color 0.2s',
    },
    textarea: {
      width: '100%',
      padding: '14px 16px',
      backgroundColor: 'var(--color-primary-bg)',
      border: '1px solid rgba(212,169,68,0.2)',
      color: 'var(--color-text)',
      fontSize: '14px',
      outline: 'none',
      fontFamily: 'var(--font-body)',
      transition: 'border-color 0.2s',
      height: '140px',
      resize: 'vertical',
    },
    submitBtn: {
      backgroundColor: 'var(--color-primary)',
      color: 'var(--color-bg)',
      padding: '16px 32px',
      fontSize: '11px',
      letterSpacing: '0.15em',
      textTransform: 'uppercase',
      fontWeight: 600,
      width: 'fit-content',
    },
    mapPlaceholder: {
      width: '100%',
      height: '250px',
      backgroundColor: 'var(--color-bg-secondary)',
      border: '1px solid var(--color-primary)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--color-text-muted)',
      fontSize: '14px',
      marginTop: '24px',
    }
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch("https://formsubmit.co/ajax/alibhai.ali30@gmail.com", {
        method: "POST",
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          service: formData.service,
          message: formData.message,
          _subject: "New Inquiry from ILA Associates Website",
          _template: "table"
        })
      });
      
      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', service: '', message: '' });
      } else {
        const errorData = await response.json().catch(() => ({}));
        console.error("Form submission failed", errorData);
        
        if (errorData.message && errorData.message.includes("activation")) {
          alert("Action Required: FormSubmit sent an activation email to alibhai.ali30@gmail.com. Please click the activation link in that email before the form can work.");
        } else {
          alert(`Error: ${errorData.message || "Something went wrong"}. Please check the console or email us directly.`);
        }
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Network error: Something went wrong. Please check your internet connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" style={styles.section}>
      <div style={styles.bgLetter}>C</div>
      <div style={styles.container}>
        <div style={styles.headerLabel}>
          <div style={styles.line}></div>
          <span className="white-patti">Contact Us</span>
        </div>
        <h2 style={styles.heading}>
          Begin a Conversation <br />
          <span style={styles.em}>Worth Having.</span>
        </h2>

        <div style={styles.grid}>
          {/* Left Column - Contact Info */}
          <div>
            <div style={styles.infoSection}>
              <div style={styles.infoLabel}>Head Office</div>
              <div style={styles.infoLine}></div>
              <div style={styles.infoText}>
                <a href="https://maps.app.goo.gl/Cyj53BYgN39BD4z76" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>
                  C-177<br />
                  Sector 72<br />
                  Noida 201301
                </a><br />
                <br />
                <a href="tel:+919650920853" style={styles.linkText}>+91 9650920853</a><br />
                <a href="mailto:alibhai.ali30@gmail.com" style={styles.linkText}>alibhai.ali30@gmail.com</a>
              </div>

              <div style={styles.mapPlaceholder}>
                <iframe 
                  title="Google Maps Location"
                  src="https://maps.google.com/maps?q=C-177,+Sector+72,+Noida&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

            <div style={styles.infoSection}>
              <div style={styles.infoLabel}>Office Hours</div>
              <div style={styles.infoLine}></div>
              <div style={styles.infoText}>
                Monday – Saturday<br />
                9:30 AM – 6:30 PM IST<br />
                <br />
                <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
                  For urgent matters, please call our main line.
                </span>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div>
            {submitted ? (
              <div style={{
                border: '1px solid var(--color-primary)',
                padding: '60px 40px',
                textAlign: 'center',
                backgroundColor: 'var(--color-bg-secondary)'
              }}>
                <div style={{ width: 1, height: 60, backgroundColor: 'var(--color-primary)', margin: '0 auto 32px' }}></div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 32, marginBottom: 16 }}>Thank You.</h3>
                <p style={{ color: 'var(--color-text-muted)', marginBottom: 32 }}>We have received your inquiry and will contact you shortly.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  style={{ color: 'var(--color-primary)', borderBottom: '1px solid var(--color-primary-dark)', paddingBottom: 4, background: 'none', border: 'none', cursor: 'pointer', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.15em' }}
                >
                  Send Another Inquiry →
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={styles.form}>
                <div style={{ fontSize: 11, letterSpacing: '0.15em', color: 'var(--color-primary-dark)', textTransform: 'uppercase', marginBottom: 8 }}>
                  <span className="white-patti">Schedule a Consultation</span>
                </div>
                <div style={{ height: 1, background: 'linear-gradient(90deg, var(--color-primary), transparent)', marginBottom: 8 }}></div>

                <div style={styles.inputGrid}>
                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Full Name *</label>
                    <input 
                      style={styles.input} 
                      type="text" 
                      required 
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Email Address *</label>
                    <input 
                      style={styles.input} 
                      type="email" 
                      required 
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                      placeholder="jane@example.com"
                    />
                  </div>
                </div>

                <div style={styles.inputGroup}>
                  <label style={styles.label}>Service of Interest *</label>
                  <select 
                    style={styles.input} 
                    required
                    value={formData.service}
                    onChange={e => setFormData({...formData, service: e.target.value})}
                  >
                    <option value="" style={{backgroundColor: 'var(--color-bg-secondary)'}}>Select a service...</option>
                    <option value="itr" style={{backgroundColor: 'var(--color-bg-secondary)'}}>Income Tax & ITR Filing</option>
                    <option value="gst" style={{backgroundColor: 'var(--color-bg-secondary)'}}>GST Registration & Return</option>
                    <option value="company" style={{backgroundColor: 'var(--color-bg-secondary)'}}>Company / Firm Registration</option>
                    <option value="tds" style={{backgroundColor: 'var(--color-bg-secondary)'}}>TDS Return</option>
                    <option value="audit" style={{backgroundColor: 'var(--color-bg-secondary)'}}>Audit & Accounting</option>
                    <option value="other" style={{backgroundColor: 'var(--color-bg-secondary)'}}>Other Consulting</option>
                  </select>
                </div>

                <div style={styles.inputGroup}>
                  <label style={styles.label}>How can we help?</label>
                  <textarea 
                    style={styles.textarea}
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                    placeholder="Briefly describe your requirements..."
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  style={{
                    ...styles.submitBtn,
                    opacity: isSubmitting ? 0.7 : 1,
                    cursor: isSubmitting ? 'not-allowed' : 'pointer'
                  }}
                  onMouseOver={e => !isSubmitting && (e.target.style.backgroundColor = 'var(--color-primary-dark)')}
                  onMouseOut={e => !isSubmitting && (e.target.style.backgroundColor = 'var(--color-primary)')}
                >
                  {isSubmitting ? 'Sending...' : 'Submit Inquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
