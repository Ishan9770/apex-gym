'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiMapPin, FiPhone, FiMail, FiClock } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const info = [
  { icon: FiMapPin, label: 'Address', value: '4th Floor, Shri Ram Plaza, GE Road, Raipur, CG 492001' },
  { icon: FiPhone, label: 'Phone', value: '+91 98765 43210' },
  { icon: FiMail, label: 'Email', value: 'hello@apexgym.in' },
  { icon: FiClock, label: 'Hours', value: 'Mon–Sat: 5:00 AM – 11:00 PM\nSunday: 6:00 AM – 9:00 PM\n24/7 for Annual members' },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="contact" ref={ref} style={{ background: '#0A0A0A', padding: '7rem 0', position: 'relative' }}>
      <div className="divider-gold" style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 3rem' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} style={{ marginBottom: '5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ width: '2.5rem', height: '1px', background: '#D4AF37' }} />
            <span className="section-label">Get In Touch</span>
          </div>
          <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', lineHeight: '0.95', color: '#fff', letterSpacing: '0.04em' }}>
            FIND<br /><span className="text-gold-gradient">US HERE</span>
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem' }}>
          {/* Left */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {info.map((item, i) => (
              <motion.div key={item.label} initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: i * 0.1 }}
                style={{ display: 'flex', gap: '1.25rem' }}
              >
                <div style={{ width: '2.75rem', height: '2.75rem', border: '1px solid rgba(212,175,55,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: '#D4AF37' }}>
                  <item.icon size={18} />
                </div>
                <div>
                  <div style={{ fontSize: '0.6rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)', marginBottom: '0.5rem' }}>{item.label}</div>
                  <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.87rem', lineHeight: 1.75, whiteSpace: 'pre-line' }}>{item.value}</div>
                </div>
              </motion.div>
            ))}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', paddingTop: '0.5rem' }}>
              <a href="tel:+919876543210" className="btn-gold" style={{ padding: '0.85rem 2rem', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <FiPhone size={14} /><span>CALL NOW</span>
              </a>
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="btn-outline-gold" style={{ padding: '0.85rem 2rem', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <FaWhatsapp size={16} />WhatsApp Us
              </a>
            </div>
          </div>

          {/* Map placeholder */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3 }}
            style={{ background: '#181818', border: '1px solid rgba(255,255,255,0.06)', minHeight: '24rem', position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', overflow: 'hidden' }}
          >
            <div style={{ position: 'absolute', inset: 0, opacity: 0.08, backgroundImage: 'repeating-linear-gradient(0deg,#fff 0,transparent 1px,transparent 40px),repeating-linear-gradient(90deg,#fff 0,transparent 1px,transparent 40px)' }} />
            <div className="pulse-gold" style={{ width: '3.5rem', height: '3.5rem', border: '2px solid #D4AF37', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#D4AF37', position: 'relative', zIndex: 1 }}>
              <FiMapPin size={20} />
            </div>
            <div className="font-display" style={{ fontSize: '1.5rem', color: '#fff', letterSpacing: '0.12em', position: 'relative', zIndex: 1 }}>APEX GYM</div>
            <div style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.78rem', position: 'relative', zIndex: 1 }}>GE Road, Raipur, CG</div>
            <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" style={{ color: '#D4AF37', fontSize: '0.72rem', letterSpacing: '0.15em', textTransform: 'uppercase', textDecoration: 'none', position: 'relative', zIndex: 1 }}>Get Directions →</a>
          </motion.div>
        </div>
      </div>

      {/* WhatsApp float */}
      <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="whatsapp-float">
        <FaWhatsapp size={28} color="white" />
      </a>
    </section>
  );
}
