import FadeIn from './FadeIn';

const reviews = [
  {
    quote:
      'They transformed our brand completely. The attention to detail and creative thinking was beyond anything we expected.',
    author: 'James Wiriyakorn',
    role: 'CEO, Luminary Co.',
    initials: 'JW',
  },
  {
    quote:
      'Our website conversion rate increased by 40% after the redesign. Professional, fast, and truly understood our vision.',
    author: 'Priya Nair',
    role: 'Founder, Verdant Foods',
    initials: 'PN',
  },
  {
    quote:
      "The team brought energy and ideas we hadn't imagined. They're not just designers — they're strategic partners.",
    author: 'Lucas Braun',
    role: 'Marketing Director, Archetype Studio',
    initials: 'LB',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-32 px-6" style={{ background: '#F0EBE3' }}>
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <p className="text-sm tracking-[0.3em] uppercase mb-4" style={{ color: 'var(--accent)' }}>
            Kind Words
          </p>
          <h2 className="text-5xl sm:text-6xl font-bold leading-tight mb-16" style={{ color: 'var(--fg)' }}>
            Client Stories
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <FadeIn key={r.author} delay={i * 0.12}>
              <div
                className="rounded-3xl p-8 hover:-translate-y-1 transition-transform duration-300 h-full flex flex-col"
                style={{ background: 'var(--bg)', border: '1px solid #e8dfd4' }}
              >
                <div className="text-5xl font-serif leading-none mb-6" style={{ color: 'var(--accent)' }}>
                  &ldquo;
                </div>
                <p className="leading-relaxed mb-8 text-[15px] flex-1" style={{ color: 'var(--fg-muted)' }}>
                  {r.quote}
                </p>
                <div className="flex items-center gap-3 pt-6" style={{ borderTop: '1px solid #e8dfd4' }}>
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                    style={{ background: 'var(--fg)', color: 'var(--bg)' }}
                  >
                    {r.initials}
                  </div>
                  <div>
                    <div className="text-sm font-semibold" style={{ color: 'var(--fg)' }}>{r.author}</div>
                    <div className="text-xs mt-0.5" style={{ color: 'var(--fg-muted)' }}>{r.role}</div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
