'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
  { label: 'Blog', href: '#blog' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'backdrop-blur-sm border-b'
          : 'bg-transparent'
      }`}
      style={scrolled ? { background: 'rgba(250,247,242,0.92)', borderColor: '#e8dfd4' } : {}}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="text-xl font-bold tracking-tight" style={{ color: 'var(--fg)' }}>
          STUDIO<span style={{ color: 'var(--accent)' }}>.</span>
        </a>

        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm transition-colors tracking-wide"
              style={{ color: 'var(--fg-muted)' }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = 'var(--fg)')}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = 'var(--fg-muted)')}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="text-sm px-5 py-2.5 rounded-full transition-colors"
            style={{ background: 'var(--fg)', color: 'var(--bg)' }}
          >
            Let&apos;s Talk
          </a>
        </nav>

        <button
          className="md:hidden p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div
          className="md:hidden border-t px-6 py-6 flex flex-col gap-5"
          style={{ background: 'var(--bg)', borderColor: '#e8dfd4' }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-base transition-colors"
              style={{ color: 'var(--fg-muted)' }}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="text-sm px-5 py-3 rounded-full text-center"
            style={{ background: 'var(--fg)', color: 'var(--bg)' }}
            onClick={() => setOpen(false)}
          >
            Let&apos;s Talk
          </a>
        </div>
      )}
    </header>
  );
}
