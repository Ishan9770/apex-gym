'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const data = [
  { name: 'Vikram Patel', lost: '22 kg', dur: '5 months', bw: '94 kg', aw: '72 kg', quote: 'Apex changed my entire relationship with fitness. The structured program and daily accountability from my trainer made it impossible to quit.', bImg: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=300&q=80', aImg: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=300&q=80' },
  { name: 'Sneha Joshi', lost: '20 kg', dur: '6 months', bw: '78 kg', aw: '58 kg', quote: 'The combination of personal training and nutrition coaching was the game-changer. I\'ve never felt stronger or more confident.', bImg: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=300&q=80', aImg: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=500&q=80' },
  { name: 'Rahul Gupta', lost: '28 kg', dur: '8 months', bw: '108 kg', aw: '80 kg', quote: 'I tried everything before Apex. The difference is the science-backed approach and trainers who genuinely care about your progress.', bImg: 'https://images.unsplash.com/photo-1584466977773-e625c37cdd50?w=300&q=80', aImg: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=500&q=80' },
];

export default function Transformations() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} style={{ background: '#111111', padding: '7rem 0', position: 'relative' }}>
      <div className="divider-gold" style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 3rem' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ width: '2.5rem', height: '1px', background: '#D4AF37' }} />
            <span className="section-label">Real Results</span>
            <div style={{ width: '2.5rem', height: '1px', background: '#D4AF37' }} />
          </div>
          <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', lineHeight: '0.95', color: '#fff', letterSpacing: '0.04em' }}>
            SUCCESS<br /><span className="text-gold-gradient">STORIES</span>
          </h2>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {data.map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: i * 0.18, duration: 0.7 }}
              style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '2.5rem', alignItems: 'center', background: '#0A0A0A', border: '1px solid rgba(255,255,255,0.06)', padding: '2rem 2.5rem' }}
            >
              {/* Images */}
              <div style={{ display: 'flex', gap: '0.75rem', flexShrink: 0 }}>
                <div style={{ position: 'relative' }}>
                  <img src={t.bImg} alt="Before" style={{ width: '7rem', height: '9rem', objectFit: 'cover', objectPosition: 'top', display: 'block', filter: 'grayscale(1)' }} />
                  <div style={{ position: 'absolute', bottom: '-0.6rem', left: '50%', transform: 'translateX(-50%)', background: '#181818', border: '1px solid rgba(255,255,255,0.1)', padding: '0.15rem 0.6rem', fontSize: '0.55rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', whiteSpace: 'nowrap' }}>Before</div>
                </div>
                <div style={{ position: 'relative' }}>
                  <img src={t.aImg} alt="After" style={{ width: '7rem', height: '9rem', objectFit: 'cover', objectPosition: 'top', display: 'block' }} />
                  <div style={{ position: 'absolute', bottom: '-0.6rem', left: '50%', transform: 'translateX(-50%)', background: '#D4AF37', padding: '0.15rem 0.6rem', fontSize: '0.55rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#000', fontWeight: 700, whiteSpace: 'nowrap' }}>After</div>
                </div>
              </div>
              {/* Text */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
                  <span className="font-display" style={{ fontSize: '1.5rem', color: '#fff', letterSpacing: '0.1em' }}>{t.name.toUpperCase()}</span>
                  <div style={{ background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.25)', padding: '0.25rem 0.75rem' }}>
                    <span style={{ color: '#D4AF37', fontSize: '0.72rem', fontWeight: 700 }}>−{t.lost}</span>
                  </div>
                  <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.75rem' }}>{t.dur}</span>
                </div>
                <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.25rem' }}>
                  <div><div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.2)', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Before</div><div style={{ color: 'rgba(255,255,255,0.55)', fontWeight: 500, marginTop: '2px' }}>{t.bw}</div></div>
                  <div style={{ width: '1px', background: 'rgba(255,255,255,0.08)' }} />
                  <div><div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.2)', textTransform: 'uppercase', letterSpacing: '0.15em' }}>After</div><div style={{ color: '#D4AF37', fontWeight: 500, marginTop: '2px' }}>{t.aw}</div></div>
                </div>
                <blockquote className="font-serif" style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.4)', fontSize: '0.95rem', lineHeight: 1.75, borderLeft: '2px solid rgba(212,175,55,0.3)', paddingLeft: '1rem', margin: 0 }}>
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
