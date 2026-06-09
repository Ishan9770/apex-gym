'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiInstagram, FiTwitter, FiLinkedin } from 'react-icons/fi';

const trainers = [
  { name: 'Arjun Mehta', specialty: 'Strength & Conditioning', exp: '8 Years', cert: 'NSCA-CSCS, ACE-CPT', img: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=500&q=80' },
  { name: 'Priya Sharma', specialty: 'Yoga & Wellness', exp: '6 Years', cert: 'RYT-500, Pilates Cert.', img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=500&q=80' },
  { name: 'Rohit Singh', specialty: 'CrossFit & HIIT', exp: '7 Years', cert: 'CrossFit L2, NASM-CPT', img: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=500&q=80' },
  { name: 'Kavya Reddy', specialty: 'Nutrition & Fat Loss', exp: '5 Years', cert: 'Precision Nutrition L2', img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&q=80' },
];

export default function Trainers() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="trainers" ref={ref} style={{ background: '#111111', padding: '7rem 0', position: 'relative' }}>
      <div className="divider-gold" style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 3rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '5rem', gap: '2rem', flexWrap: 'wrap' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ width: '2.5rem', height: '1px', background: '#D4AF37' }} />
              <span className="section-label">The Experts</span>
            </div>
            <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', lineHeight: '0.95', color: '#fff', letterSpacing: '0.04em' }}>
              MEET YOUR<br /><span className="text-gold-gradient">COACHES</span>
            </h2>
          </motion.div>
          <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.82rem', maxWidth: '18rem', lineHeight: 1.75 }}>Every trainer holds international certifications and brings proven expertise to your journey.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
          {trainers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.7 }}
              className="card-glow trainer-card-wrap"
              style={{ background: '#0A0A0A', border: '1px solid rgba(255,255,255,0.06)', position: 'relative', overflow: 'hidden' }}
            >
              {/* Image */}
              <div style={{ position: 'relative', aspectRatio: '3/4', overflow: 'hidden' }}>
                <img src={t.img} alt={t.name} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', display: 'block', transition: 'transform 0.7s ease' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.95) 100%)' }} />
              </div>

              {/* Info */}
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.5rem' }}>
                <div style={{ fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(212,175,55,0.65)', marginBottom: '0.35rem' }}>{t.specialty}</div>
                <div className="font-display" style={{ fontSize: '1.25rem', color: '#fff', letterSpacing: '0.1em', marginBottom: '0.35rem' }}>{t.name.toUpperCase()}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.65rem' }}>{t.cert}</span>
                  <span style={{ color: '#D4AF37', fontSize: '0.72rem', fontWeight: 500 }}>{t.exp}</span>
                </div>
                {/* Social icons - show on hover via CSS */}
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                  {[FiInstagram, FiTwitter, FiLinkedin].map((Icon, j) => (
                    <button key={j} style={{ width: '1.75rem', height: '1.75rem', border: '1px solid rgba(212,175,55,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'transparent', cursor: 'pointer', color: '#D4AF37' }}>
                      <Icon size={12} />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
