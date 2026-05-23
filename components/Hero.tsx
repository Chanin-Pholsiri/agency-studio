'use client';

import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const stats = [
  { num: '80+', label: 'Projects Delivered' },
  { num: '5+', label: 'Years Experience' },
  { num: '40+', label: 'Happy Clients' },
  { num: '12', label: 'Awards Won' },
];

export default function Hero() {
  return (
    <section
      className="min-h-screen flex flex-col justify-center px-6 pt-20"
      style={{ background: 'var(--bg)' }}
    >
      <div className="max-w-7xl mx-auto w-full pt-16">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-sm tracking-[0.3em] uppercase mb-8"
          style={{ color: 'var(--accent)' }}
        >
          Design Agency — Est. 2020
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-[clamp(3rem,10vw,9rem)] font-bold leading-[0.9] tracking-tight"
          style={{ color: 'var(--fg)' }}
        >
          We craft<br />
          <span style={{ color: 'var(--accent)' }}>beautiful</span><br />
          brands.
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-6"
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-full text-sm tracking-wide transition-opacity hover:opacity-80"
            style={{ background: 'var(--fg)', color: 'var(--bg)' }}
          >
            View Our Work
            <ArrowDown size={16} className="group-hover:translate-y-0.5 transition-transform" />
          </a>
          <a
            href="#services"
            className="text-sm tracking-wide underline underline-offset-4 transition-opacity hover:opacity-60"
            style={{ color: 'var(--fg-muted)' }}
          >
            What we do
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-24 pt-10 grid grid-cols-2 sm:grid-cols-4 gap-8"
          style={{ borderTop: '1px solid var(--bg-soft)', borderTopColor: '#e8dfd4' }}
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.9 + i * 0.1 }}
            >
              <div className="text-3xl font-bold" style={{ color: 'var(--fg)' }}>{s.num}</div>
              <div className="text-sm mt-1" style={{ color: 'var(--fg-muted)' }}>{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
