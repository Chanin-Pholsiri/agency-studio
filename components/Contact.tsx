'use client';

import { useState } from 'react';
import { Send } from 'lucide-react';
import FadeIn from './FadeIn';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', project: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const inputStyle = {
    background: 'rgba(250,247,242,0.06)',
    border: '1px solid rgba(196,168,130,0.2)',
    color: '#FAF7F2',
    borderRadius: '0.75rem',
    padding: '0.875rem 1rem',
    fontSize: '0.875rem',
    width: '100%',
    outline: 'none',
  };

  return (
    <section id="contact" className="py-32 px-6" style={{ background: 'var(--dark)', backgroundColor: '#1c1410' }}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        <FadeIn direction="right">
          <p className="text-sm tracking-[0.3em] uppercase mb-4" style={{ color: 'var(--accent)' }}>
            Get In Touch
          </p>
          <h2 className="text-5xl sm:text-6xl font-bold leading-tight mb-6" style={{ color: '#FAF7F2' }}>
            Let&apos;s build<br />
            <span style={{ color: '#c4a882' }}>something</span><br />
            great.
          </h2>
          <p className="leading-relaxed max-w-sm mb-10" style={{ color: '#a0907a' }}>
            Have a project in mind? We&apos;d love to hear about it. Drop us a message and we&apos;ll
            get back to you within 24 hours.
          </p>

          <div className="flex flex-col gap-4">
            <a href="mailto:hello@studio.design" className="text-sm transition-colors hover:opacity-80" style={{ color: '#a0907a' }}>
              hello@studio.design
            </a>
            <a href="tel:+66800000000" className="text-sm transition-colors hover:opacity-80" style={{ color: '#a0907a' }}>
              +66 80 000 0000
            </a>
            <span className="text-sm" style={{ color: '#5a4a3a' }}>Bangkok, Thailand</span>
          </div>
        </FadeIn>

        <FadeIn direction="left" delay={0.15}>
          {sent ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center py-20">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(196,168,130,0.15)' }}
              >
                <Send size={24} style={{ color: 'var(--accent)' }} />
              </div>
              <h3 className="text-2xl font-bold" style={{ color: '#FAF7F2' }}>Message Sent!</h3>
              <p style={{ color: '#a0907a' }}>We&apos;ll be in touch within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs tracking-wider uppercase mb-2 block" style={{ color: '#7a6a5a' }}>
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label className="text-xs tracking-wider uppercase mb-2 block" style={{ color: '#7a6a5a' }}>
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    style={inputStyle}
                  />
                </div>
              </div>

              <div>
                <label className="text-xs tracking-wider uppercase mb-2 block" style={{ color: '#7a6a5a' }}>
                  Project Type
                </label>
                <select
                  name="project"
                  value={form.project}
                  onChange={handleChange}
                  style={{ ...inputStyle, appearance: 'none' }}
                >
                  <option value="" style={{ background: '#1c1410' }}>Select a service...</option>
                  <option value="brand" style={{ background: '#1c1410' }}>Brand Identity & Logo</option>
                  <option value="web" style={{ background: '#1c1410' }}>Web Design & Development</option>
                  <option value="ux" style={{ background: '#1c1410' }}>UI/UX Design</option>
                  <option value="social" style={{ background: '#1c1410' }}>Social Media & Content</option>
                  <option value="other" style={{ background: '#1c1410' }}>Other</option>
                </select>
              </div>

              <div>
                <label className="text-xs tracking-wider uppercase mb-2 block" style={{ color: '#7a6a5a' }}>
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project..."
                  style={{ ...inputStyle, resize: 'none' }}
                />
              </div>

              <button
                type="submit"
                className="group flex items-center justify-center gap-3 py-4 rounded-full text-sm font-semibold transition-opacity hover:opacity-80"
                style={{ background: 'var(--accent)', color: 'var(--fg)' }}
              >
                Send Message
                <Send size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            </form>
          )}
        </FadeIn>
      </div>
    </section>
  );
}
