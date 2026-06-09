'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';

const navLinks = [
  { label: 'Home', href: 'hero' },
  { label: 'About', href: 'about' },
  { label: 'Programs', href: 'services' },
  { label: 'Trainers', href: 'trainers' },
  { label: 'Pricing', href: 'pricing' },
  { label: 'Gallery', href: 'gallery' },
  { label: 'Contact', href: 'contact' },
];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: scrolled ? '0.9rem 3rem' : '1.5rem 3rem',
          background: scrolled ? 'rgba(10,10,10,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(24px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(212,175,55,0.1)' : 'none',
          transition: 'all 0.4s ease',
        }}
      >
        {/* Logo */}
        <button
          onClick={() => scrollTo('hero')}
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'none', border: 'none', cursor: 'pointer' }}
        >
          <div style={{
            width: '36px', height: '36px',
            border: '1px solid #D4AF37',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            position: 'relative',
          }}>
            <span className="font-display" style={{ color: '#D4AF37', fontSize: '1.2rem' }}>A</span>
            <div style={{ position: 'absolute', top: '-3px', right: '-3px', width: '6px', height: '6px', background: '#D4AF37', borderRadius: '50%' }} />
          </div>
          <div style={{ textAlign: 'left' }}>
            <div className="font-display" style={{ color: '#fff', fontSize: '1.25rem', letterSpacing: '0.18em', lineHeight: 1 }}>APEX</div>
            <div style={{ fontSize: '0.48rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: '#D4AF37', marginTop: '1px' }}>Elite Fitness</div>
          </div>
        </button>

        {/* Desktop nav */}
        <div style={{ display: 'flex', gap: '2.25rem', alignItems: 'center' }} className="hidden-mobile">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="hover-underline-gold"
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: 'rgba(255,255,255,0.55)', fontSize: '0.82rem',
                fontWeight: 400, letterSpacing: '0.04em',
                transition: 'color 0.3s', fontFamily: 'inherit',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
            >
              {link.label}
            </button>
          ))}
          <button
            className="btn-gold"
            style={{ padding: '0.65rem 1.75rem' }}
            onClick={() => scrollTo('trial')}
          >
            <span>Free Trial</span>
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#fff', display: 'none' }}
          className="show-mobile"
        >
          {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 99,
              background: 'rgba(10,10,10,0.97)',
              backdropFilter: 'blur(24px)',
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', gap: '2rem',
            }}
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => { scrollTo(link.href); setMobileOpen(false); }}
                className="font-display"
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: '#fff', fontSize: '2.5rem', letterSpacing: '0.12em',
                  fontFamily: '"Bebas Neue", "Impact", sans-serif',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = '#D4AF37')}
                onMouseLeave={e => (e.currentTarget.style.color = '#fff')}
              >
                {link.label.toUpperCase()}
              </motion.button>
            ))}
            <button
              className="btn-gold"
              style={{ padding: '1rem 2.5rem', marginTop: '1rem' }}
              onClick={() => { scrollTo('trial'); setMobileOpen(false); }}
            >
              <span>FREE TRIAL</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 900px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 901px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </>
  );
}
