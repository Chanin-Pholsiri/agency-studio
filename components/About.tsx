import FadeIn from './FadeIn';

const team = [
  { name: 'Alex Chen', role: 'Creative Director', initials: 'AC', bg: '#1c1410', fg: '#FAF7F2' },
  { name: 'Sara Kim', role: 'Lead UI/UX Designer', initials: 'SK', bg: '#e8dfd4', fg: '#1c1410' },
  { name: 'Nico Blum', role: 'Frontend Developer', initials: 'NB', bg: '#d4e8d4', fg: '#1c4020' },
  { name: 'Mia Torres', role: 'Brand Strategist', initials: 'MT', bg: '#e8d4c4', fg: '#401c10' },
];

const values = [
  'Human-centered design, always',
  'Transparent process & communication',
  'Pixel-perfect execution, every time',
];

export default function About() {
  return (
    <section id="about" className="py-32 px-6" style={{ background: 'var(--bg)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <FadeIn direction="right">
            <p className="text-sm tracking-[0.3em] uppercase mb-4" style={{ color: 'var(--accent)' }}>
              About Us
            </p>
            <h2 className="text-5xl sm:text-6xl font-bold leading-tight mb-8" style={{ color: 'var(--fg)' }}>
              A team of <br />
              <span style={{ color: 'var(--accent)' }}>curious</span> creators.
            </h2>
            <p className="leading-relaxed text-lg mb-6" style={{ color: 'var(--fg-muted)' }}>
              We&apos;re a small, focused design studio obsessed with craft. Every project is an
              opportunity to solve a real problem with beauty and clarity.
            </p>
            <p className="leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
              Founded in 2020, we&apos;ve partnered with startups, scale-ups, and established brands
              across Asia and beyond — helping them stand out in a crowded world.
            </p>

            <div className="mt-10 flex flex-col gap-4">
              {values.map((v) => (
                <div key={v} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: 'var(--accent)' }} />
                  <span className="text-sm" style={{ color: 'var(--fg-muted)' }}>{v}</span>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn direction="left" delay={0.15}>
            <p className="text-sm tracking-[0.3em] uppercase mb-8" style={{ color: 'var(--accent)' }}>
              The Team
            </p>
            <div className="grid grid-cols-2 gap-4">
              {team.map((member) => (
                <div
                  key={member.name}
                  className="rounded-2xl p-6 hover:-translate-y-1 transition-transform duration-300"
                  style={{ background: 'var(--bg-soft)', backgroundColor: '#F0EBE3' }}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold mb-4"
                    style={{ background: member.bg, color: member.fg }}
                  >
                    {member.initials}
                  </div>
                  <div className="font-semibold" style={{ color: 'var(--fg)' }}>{member.name}</div>
                  <div className="text-sm mt-0.5" style={{ color: 'var(--fg-muted)' }}>{member.role}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
