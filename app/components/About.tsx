'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiCheck } from 'react-icons/fi';

const benefits = [
  'Olympic-grade free weights and barbells',
  'AI-powered workout tracking system',
  'Private shower and locker facilities',
  'Certified nutritionists on staff',
  '24/7 access for premium members',
  'Monthly body composition analysis',
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="about"
      ref={ref}
      style={{ background: '#111111', padding: '7rem 0', position: 'relative', overflow: 'hidden' }}
    >
      {/* Top divider */}
      <div className="divider-gold" style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 3rem' }}>
        {/* Two-column grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '5rem',
            alignItems: 'center',
          }}
        >
          {/* ---- LEFT: IMAGE ---- */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            style={{ position: 'relative' }}
          >
            {/* Corner accents */}
            <div style={{ position: 'absolute', top: '-1rem', left: '-1rem', width: '5rem', height: '5rem', borderTop: '2px solid rgba(212,175,55,0.3)', borderLeft: '2px solid rgba(212,175,55,0.3)', zIndex: 2 }} />
            <div style={{ position: 'absolute', bottom: '-2.5rem', right: '-2.5rem', width: '5rem', height: '5rem', borderBottom: '2px solid rgba(212,175,55,0.3)', borderRight: '2px solid rgba(212,175,55,0.3)', zIndex: 2 }} />

            {/* Main image */}
            <div style={{ position: 'relative', aspectRatio: '4/5', overflow: 'hidden' }}>
              <img
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80"
                alt="Apex Gym interior"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', display: 'block' }}
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 55%, rgba(0,0,0,0.65) 100%)' }} />
            </div>

            {/* Floating quote card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
              style={{
                position: 'absolute',
                bottom: '-1.5rem',
                right: '-1.5rem',
                background: 'rgba(255,255,255,0.04)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(212,175,55,0.25)',
                padding: '1.25rem 1.75rem',
                zIndex: 3,
              }}
            >
              <div className="font-serif" style={{ fontStyle: 'italic', color: '#D4AF37', fontSize: '1rem' }}>
                &ldquo;Where Legends Are Made&rdquo;
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                <div style={{ width: '1.5rem', height: '1px', background: 'rgba(212,175,55,0.4)' }} />
                <span className="section-label" style={{ color: 'rgba(255,255,255,0.3)' }}>Our Motto</span>
              </div>
            </motion.div>
          </motion.div>

          {/* ---- RIGHT: CONTENT ---- */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Label */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ width: '2.5rem', height: '1px', background: '#D4AF37' }} />
              <span className="section-label">Our Story</span>
            </div>

            {/* Heading */}
            <h2
              className="font-display"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', lineHeight: '0.95', letterSpacing: '0.04em', color: '#fff', marginBottom: '2rem' }}
            >
              MORE THAN<br />
              A <span className="text-gold-gradient">GYM</span>
            </h2>

            {/* Italic intro */}
            <p
              className="font-serif"
              style={{ fontStyle: 'italic', fontSize: '1.15rem', color: 'rgba(255,255,255,0.55)', lineHeight: '1.75', marginBottom: '1.25rem' }}
            >
              Founded in 2014, Apex Gym was born from a single belief — that every person deserves access to elite-level fitness.
            </p>

            <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.875rem', lineHeight: '1.85', marginBottom: '1.1rem' }}>
              What started as a small training space in Raipur has grown into the city&apos;s most respected fitness institution. We&apos;ve helped over 500 members achieve transformations they once thought impossible.
            </p>

            <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.875rem', lineHeight: '1.85', marginBottom: '2rem' }}>
              Our mission: combine world-class equipment, certified expertise, and a culture of relentless improvement to help you become the best version of yourself.
            </p>

            {/* Benefits grid */}
            <div
              style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '2.5rem' }}
            >
              {benefits.map((benefit, i) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, x: 16 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.07 }}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}
                >
                  <div
                    style={{
                      width: '1.1rem', height: '1.1rem',
                      border: '1px solid rgba(212,175,55,0.35)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0, color: '#D4AF37',
                    }}
                  >
                    <FiCheck size={11} />
                  </div>
                  <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.82rem' }}>{benefit}</span>
                </motion.div>
              ))}
            </div>

            <button
              className="btn-gold"
              style={{ padding: '1rem 2.5rem' }}
              onClick={() => document.querySelector('#trial')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <span>START YOUR JOURNEY</span>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
