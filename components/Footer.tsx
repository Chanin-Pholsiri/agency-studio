export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="px-6 py-10" style={{ background: '#1c1410', borderTop: '1px solid #2e221a' }}>
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <a href="#" className="text-xl font-bold tracking-tight" style={{ color: '#FAF7F2' }}>
          STUDIO<span style={{ color: '#c4a882' }}>.</span>
        </a>
        <p className="text-xs" style={{ color: '#5a4a3a' }}>
          © {year} Studio. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          {['Instagram', 'Behance', 'LinkedIn'].map((s) => (
            <a
              key={s}
              href="#"
              className="text-xs transition-colors hover:opacity-80"
              style={{ color: '#5a4a3a' }}
            >
              {s}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
