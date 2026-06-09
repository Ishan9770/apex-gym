'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const rows = [
  { day: 'Monday', time: '6:00 AM', cls: 'CrossFit Foundations', trainer: 'Rohit Singh', type: 'High Intensity', col: '#ef4444' },
  { day: 'Monday', time: '8:00 AM', cls: 'Morning Yoga Flow', trainer: 'Priya Sharma', type: 'Wellness', col: '#4ade80' },
  { day: 'Monday', time: '6:00 PM', cls: 'HIIT Circuit', trainer: 'Rohit Singh', type: 'High Intensity', col: '#ef4444' },
  { day: 'Tuesday', time: '7:00 AM', cls: 'Strength & Power', trainer: 'Arjun Mehta', type: 'Strength', col: '#D4AF37' },
  { day: 'Tuesday', time: '9:00 AM', cls: 'Pilates Core', trainer: 'Priya Sharma', type: 'Wellness', col: '#4ade80' },
  { day: 'Tuesday', time: '7:00 PM', cls: 'Zumba Dance Fit', trainer: 'Kavya Reddy', type: 'Cardio', col: '#60a5fa' },
  { day: 'Wednesday', time: '6:00 AM', cls: 'Functional Training', trainer: 'Arjun Mehta', type: 'Strength', col: '#D4AF37' },
  { day: 'Wednesday', time: '6:00 PM', cls: 'BoxFit', trainer: 'Rohit Singh', type: 'High Intensity', col: '#ef4444' },
  { day: 'Thursday', time: '7:00 AM', cls: 'Olympic Lifting', trainer: 'Arjun Mehta', type: 'Strength', col: '#D4AF37' },
  { day: 'Thursday', time: '9:00 AM', cls: 'Nutrition Workshop', trainer: 'Kavya Reddy', type: 'Education', col: '#a78bfa' },
  { day: 'Thursday', time: '7:00 PM', cls: 'Cardio Blast', trainer: 'Kavya Reddy', type: 'Cardio', col: '#60a5fa' },
  { day: 'Friday', time: '6:00 AM', cls: 'CrossFit WOD', trainer: 'Rohit Singh', type: 'High Intensity', col: '#ef4444' },
  { day: 'Friday', time: '8:00 AM', cls: 'Yin Yoga', trainer: 'Priya Sharma', type: 'Wellness', col: '#4ade80' },
  { day: 'Saturday', time: '8:00 AM', cls: 'Weekend Warrior', trainer: 'Arjun Mehta', type: 'Strength', col: '#D4AF37' },
  { day: 'Saturday', time: '10:00 AM', cls: 'Open Mat Yoga', trainer: 'Priya Sharma', type: 'Wellness', col: '#4ade80' },
];

export default function Schedule() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  return (
    <section ref={ref} style={{ background: '#0A0A0A', padding: '7rem 0', position: 'relative' }}>
      <div className="divider-gold" style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 3rem' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} style={{ marginBottom: '3rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ width: '2.5rem', height: '1px', background: '#D4AF37' }} />
            <span className="section-label">Weekly Timetable</span>
          </div>
          <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', lineHeight: '0.95', color: '#fff', letterSpacing: '0.04em' }}>
            CLASS<br /><span className="text-gold-gradient">SCHEDULE</span>
          </h2>
        </motion.div>

        {/* Legend */}
        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
          {[{ c: '#ef4444', l: 'High Intensity' }, { c: '#D4AF37', l: 'Strength' }, { c: '#60a5fa', l: 'Cardio' }, { c: '#4ade80', l: 'Wellness' }, { c: '#a78bfa', l: 'Education' }].map(item => (
            <div key={item.l} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ width: '0.5rem', height: '0.5rem', borderRadius: '50%', background: item.c }} />
              <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.75rem' }}>{item.l}</span>
            </div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }} style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                {['Day', 'Time', 'Class', 'Trainer', 'Type'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '1rem 1.25rem', fontSize: '0.62rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)', fontWeight: 500 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="schedule-row" style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <td style={{ padding: '1rem 1.25rem', color: r.day.startsWith('S') ? '#D4AF37' : 'rgba(255,255,255,0.65)', fontWeight: 500 }}>{r.day}</td>
                  <td style={{ padding: '1rem 1.25rem', color: 'rgba(255,255,255,0.35)', fontFamily: 'monospace', fontSize: '0.78rem' }}>{r.time}</td>
                  <td style={{ padding: '1rem 1.25rem', color: 'rgba(255,255,255,0.8)' }}>{r.cls}</td>
                  <td style={{ padding: '1rem 1.25rem', color: 'rgba(255,255,255,0.35)' }}>{r.trainer}</td>
                  <td style={{ padding: '1rem 1.25rem' }}>
                    <span style={{ fontSize: '0.58rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 500, padding: '0.25rem 0.6rem', border: `1px solid ${r.col}35`, color: r.col, background: `${r.col}15` }}>
                      {r.type}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}
