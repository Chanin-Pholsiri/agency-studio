import FadeIn from './FadeIn';

const posts = [
  {
    tag: 'Brand Strategy',
    title: 'Why Your Logo Is Only 10% of Your Brand',
    excerpt:
      'Most businesses focus too much on the logo and not enough on the system around it. Here\'s what actually makes a brand memorable.',
    date: 'May 10, 2025',
    readTime: '5 min read',
    color: '#e8dfd4',
  },
  {
    tag: 'Web Design',
    title: 'The Case for Slower, More Intentional Websites',
    excerpt:
      'Speed matters — but not at the cost of soul. We explore how intentional design choices can make a site feel premium without sacrificing performance.',
    date: 'Apr 22, 2025',
    readTime: '7 min read',
    color: '#d4e0e8',
  },
  {
    tag: 'UI/UX',
    title: 'Designing for Trust: Small Details That Matter',
    excerpt:
      'Users decide in milliseconds whether they trust your product. Micro-interactions, spacing, and consistency all play a role you probably haven\'t thought about.',
    date: 'Mar 15, 2025',
    readTime: '6 min read',
    color: '#dde8d4',
  },
];

export default function Blog() {
  return (
    <section id="blog" className="py-32 px-6" style={{ background: '#F0EBE3' }}>
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
            <div>
              <p className="text-sm tracking-[0.3em] uppercase mb-4" style={{ color: 'var(--accent)' }}>
                Insights
              </p>
              <h2 className="text-5xl sm:text-6xl font-bold leading-tight" style={{ color: 'var(--fg)' }}>
                Journal
              </h2>
            </div>
            <a
              href="#"
              className="text-sm tracking-wide underline underline-offset-4 self-end sm:self-auto transition-opacity hover:opacity-60"
              style={{ color: 'var(--fg-muted)' }}
            >
              All articles →
            </a>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {posts.map((post, i) => (
            <FadeIn key={post.title} delay={i * 0.1}>
              <article
                className="group rounded-3xl overflow-hidden cursor-pointer hover:-translate-y-1 transition-transform duration-300 flex flex-col"
                style={{ background: 'var(--bg)', border: '1px solid #e8dfd4' }}
              >
                <div
                  className="h-44 rounded-t-3xl flex items-end p-6"
                  style={{ background: post.color }}
                >
                  <span
                    className="text-xs px-3 py-1.5 rounded-full font-medium"
                    style={{ background: 'var(--bg)', color: 'var(--fg)' }}
                  >
                    {post.tag}
                  </span>
                </div>

                <div className="p-7 flex flex-col flex-1">
                  <h3
                    className="text-lg font-bold leading-snug mb-3 group-hover:opacity-70 transition-opacity"
                    style={{ color: 'var(--fg)' }}
                  >
                    {post.title}
                  </h3>
                  <p className="text-sm leading-relaxed flex-1 mb-6" style={{ color: 'var(--fg-muted)' }}>
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs" style={{ color: 'var(--fg-muted)' }}>
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
