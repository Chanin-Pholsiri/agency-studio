import FadeIn from './FadeIn';

const services = [
  {
    number: '01',
    title: 'Brand Identity & Logo',
    description:
      'We build cohesive brand systems — logo, typography, color palettes, and guidelines that tell your story and stand out from the crowd.',
    tags: ['Logo Design', 'Brand Strategy', 'Style Guide'],
  },
  {
    number: '02',
    title: 'Web Design & Development',
    description:
      'Pixel-perfect websites with smooth interactions. From wireframe to production — beautiful, fast, and built to convert.',
    tags: ['UI Design', 'Next.js', 'Webflow'],
  },
  {
    number: '03',
    title: 'UI/UX Design',
    description:
      'Human-centered design that solves real problems. We research, prototype, and craft intuitive experiences users love.',
    tags: ['User Research', 'Wireframing', 'Prototyping'],
  },
  {
    number: '04',
    title: 'Social Media & Content',
    description:
      'Strategic content that builds communities — from editorial calendars and copywriting to visual templates and campaigns.',
    tags: ['Social Strategy', 'Content Creation', 'Templates'],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 px-6" style={{ background: 'var(--bg)' }}>
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <p className="text-sm tracking-[0.3em] uppercase mb-4" style={{ color: 'var(--accent)' }}>
            What We Do
          </p>
          <h2 className="text-5xl sm:text-6xl font-bold leading-tight mb-16" style={{ color: 'var(--fg)' }}>
            Services
          </h2>
        </FadeIn>

        <div style={{ borderTop: '1px solid #e8dfd4' }}>
          {services.map((s, i) => (
            <FadeIn key={s.number} delay={i * 0.08}>
              <div
                className="group py-10 grid grid-cols-1 md:grid-cols-[auto_1fr_auto] gap-6 md:gap-12 items-start -mx-4 px-4 rounded-2xl cursor-default transition-colors hover:bg-[#f0ebe3]/60"
                style={{ borderBottom: '1px solid #e8dfd4' }}
              >
                <span className="text-sm font-mono pt-1" style={{ color: 'var(--accent)' }}>
                  {s.number}
                </span>
                <div>
                  <h3
                    className="text-2xl font-semibold mb-3 group-hover:translate-x-1 transition-transform"
                    style={{ color: 'var(--fg)' }}
                  >
                    {s.title}
                  </h3>
                  <p className="leading-relaxed max-w-lg" style={{ color: 'var(--fg-muted)' }}>
                    {s.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 md:justify-end">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-3 py-1.5 rounded-full"
                      style={{ background: '#e8dfd4', color: 'var(--fg-muted)' }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
