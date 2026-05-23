import FadeIn from './FadeIn';

const projects = [
  {
    id: '01',
    title: 'Luminary Co.',
    category: 'Brand Identity + Web',
    year: '2024',
    bgColor: '#1c1410',
    textColor: '#FAF7F2',
    accentColor: '#c4a882',
  },
  {
    id: '02',
    title: 'Verdant Foods',
    category: 'Packaging + Visual Identity',
    year: '2024',
    bgColor: '#e8f0e9',
    textColor: '#1c1410',
    accentColor: '#4a7c52',
  },
  {
    id: '03',
    title: 'Archetype Studio',
    category: 'UI/UX + Web Development',
    year: '2023',
    bgColor: '#e8e4f0',
    textColor: '#1c1410',
    accentColor: '#5a4a8a',
  },
  {
    id: '04',
    title: 'Bloom Social',
    category: 'Social Media + Content Strategy',
    year: '2023',
    bgColor: '#f5ede0',
    textColor: '#1c1410',
    accentColor: '#c4704a',
  },
];

export default function Portfolio() {
  return (
    <section id="work" className="py-32 px-6" style={{ background: 'var(--bg-soft)', backgroundColor: '#F0EBE3' }}>
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <div className="mb-16 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <p className="text-sm tracking-[0.3em] uppercase mb-4" style={{ color: 'var(--accent)' }}>
                Selected Work
              </p>
              <h2 className="text-5xl sm:text-6xl font-bold leading-tight" style={{ color: 'var(--fg)' }}>
                Portfolio
              </h2>
            </div>
            <a
              href="#contact"
              className="text-sm tracking-wide underline underline-offset-4 self-end sm:self-auto transition-opacity hover:opacity-60"
              style={{ color: 'var(--fg-muted)' }}
            >
              Start a project →
            </a>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((p, i) => (
            <FadeIn key={p.id} delay={i * 0.1}>
              <div
                className="group relative rounded-3xl overflow-hidden p-10 min-h-72 flex flex-col justify-between cursor-pointer hover:-translate-y-1 transition-transform duration-300"
                style={{ background: p.bgColor }}
              >
                <div className="flex items-start justify-between">
                  <span className="text-xs font-mono opacity-30" style={{ color: p.textColor }}>
                    {p.id}
                  </span>
                  <span className="text-xs opacity-30" style={{ color: p.textColor }}>
                    {p.year}
                  </span>
                </div>

                <div>
                  <div
                    className="w-8 h-1 rounded-full mb-5"
                    style={{ background: p.accentColor }}
                  />
                  <h3 className="text-3xl font-bold mb-2" style={{ color: p.textColor }}>
                    {p.title}
                  </h3>
                  <p className="text-sm opacity-60" style={{ color: p.textColor }}>
                    {p.category}
                  </p>
                </div>

                <div
                  className="absolute bottom-10 right-10 w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: `${p.textColor}22` }}
                >
                  <span className="text-lg rotate-45" style={{ color: p.textColor }}>↑</span>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
