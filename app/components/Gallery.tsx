'use client';
import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { FiX, FiMaximize2 } from 'react-icons/fi';

const imgs = [
  { src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80', cap: 'Gym Floor', h: '16rem' },
  { src: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80', cap: 'Personal Training', h: '11rem' },
  { src: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&q=80', cap: 'Cardio Area', h: '12rem' },
  { src: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&q=80', cap: 'Group Classes', h: '15rem' },
  { src: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=800&q=80', cap: 'Strength Zone', h: '14rem' },
  { src: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=800&q=80', cap: 'Equipment', h: '10rem' },
  { src: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=800&q=80', cap: 'Yoga Studio', h: '13rem' },
  { src: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&q=80', cap: 'Facilities', h: '11rem' },
];

export default function Gallery() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [lb, setLb] = useState<string | null>(null);

  return (
    <section id="gallery" ref={ref} style={{ background: '#111111', padding: '7rem 0', position: 'relative' }}>
      <div className="divider-gold" style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 3rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '5rem', gap: '2rem', flexWrap: 'wrap' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ width: '2.5rem', height: '1px', background: '#D4AF37' }} />
              <span className="section-label">The Space</span>
            </div>
            <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', lineHeight: '0.95', color: '#fff', letterSpacing: '0.04em' }}>
              OUR<br /><span className="text-gold-gradient">FACILITY</span>
            </h2>
          </motion.div>
          <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.82rem', maxWidth: '16rem', lineHeight: 1.75 }}>10,000 sq ft of premium training space with the latest equipment and world-class amenities.</p>
        </div>

        <div style={{ columns: 4, gap: '1rem' }}>
          {imgs.map((img, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: i * 0.07 }}
              className="gallery-item" style={{ breakInside: 'avoid', marginBottom: '1rem', cursor: 'pointer' }}
              onClick={() => setLb(img.src)}
            >
              <img src={img.src} alt={img.cap} style={{ width: '100%', height: img.h, objectFit: 'cover', display: 'block' }} />
              <div className="gallery-overlay">
                <div style={{ position: 'absolute', bottom: '0.75rem', left: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <FiMaximize2 size={13} style={{ color: '#D4AF37' }} />
                  <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.72rem' }}>{img.cap}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lb && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: 'fixed', inset: 0, zIndex: 200, background: 'rgba(0,0,0,0.96)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}
            onClick={() => setLb(null)}
          >
            <button onClick={() => setLb(null)} style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', width: '2.5rem', height: '2.5rem', border: '1px solid rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'transparent', color: '#fff', cursor: 'pointer' }}>
              <FiX size={20} />
            </button>
            <motion.img initial={{ scale: 0.9 }} animate={{ scale: 1 }} src={lb} alt="Gallery" style={{ maxWidth: '90vw', maxHeight: '85vh', objectFit: 'contain' }} onClick={e => e.stopPropagation()} />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
