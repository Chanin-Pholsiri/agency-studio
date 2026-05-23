import { Check } from 'lucide-react';
import FadeIn from './FadeIn';

const plans = [
  {
    name: 'Starter',
    price: '฿49,000',
    period: 'per project',
    description: 'Perfect for early-stage brands needing a solid foundation.',
    features: [
      'Logo + brand mark',
      'Color palette & typography',
      'Business card design',
      '2 revision rounds',
      'Final files (all formats)',
    ],
    cta: 'Get Started',
    highlight: false,
  },
  {
    name: 'Studio',
    price: '฿120,000',
    period: 'per project',
    description: 'Full brand identity system with a custom website.',
    features: [
      'Everything in Starter',
      'Full brand guidelines',
      'Custom website (5 pages)',
      'Social media templates',
      '4 revision rounds',
      '30-day post-launch support',
    ],
    cta: 'Most Popular',
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'let\'s talk',
    description: 'End-to-end partnership for growing companies.',
    features: [
      'Everything in Studio',
      'Ongoing retainer available',
      'Dedicated team',
      'Unlimited revisions',
      'Priority support',
      'Quarterly brand audits',
    ],
    cta: 'Contact Us',
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-32 px-6" style={{ background: 'var(--bg)' }}>
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <p className="text-sm tracking-[0.3em] uppercase mb-4" style={{ color: 'var(--accent)' }}>
            Investment
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
            <h2 className="text-5xl sm:text-6xl font-bold leading-tight" style={{ color: 'var(--fg)' }}>
              Pricing
            </h2>
            <p className="max-w-sm text-sm leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
              Transparent pricing — no surprises. Every project starts with a free discovery call.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {plans.map((plan, i) => (
            <FadeIn key={plan.name} delay={i * 0.1}>
              <div
                className="rounded-3xl p-8 flex flex-col h-full"
                style={
                  plan.highlight
                    ? { background: 'var(--fg)', color: 'var(--bg)' }
                    : { background: '#F0EBE3', border: '1px solid #e8dfd4' }
                }
              >
                <div className="mb-6">
                  <p
                    className="text-sm font-medium mb-4"
                    style={{ color: plan.highlight ? 'var(--accent)' : 'var(--accent)' }}
                  >
                    {plan.name}
                  </p>
                  <div className="flex items-end gap-2 mb-2">
                    <span
                      className="text-4xl font-bold"
                      style={{ color: plan.highlight ? 'var(--bg)' : 'var(--fg)' }}
                    >
                      {plan.price}
                    </span>
                    <span
                      className="text-sm mb-1"
                      style={{ color: plan.highlight ? '#c4a88299' : 'var(--fg-muted)' }}
                    >
                      {plan.period}
                    </span>
                  </div>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: plan.highlight ? '#c4c4b899' : 'var(--fg-muted)' }}
                  >
                    {plan.description}
                  </p>
                </div>

                <ul className="flex flex-col gap-3 flex-1 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <Check
                        size={15}
                        className="mt-0.5 flex-shrink-0"
                        style={{ color: plan.highlight ? 'var(--accent)' : 'var(--accent)' }}
                      />
                      <span style={{ color: plan.highlight ? '#f0ebe3cc' : 'var(--fg-muted)' }}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="text-center py-3.5 rounded-full text-sm font-semibold transition-opacity hover:opacity-80"
                  style={
                    plan.highlight
                      ? { background: 'var(--accent)', color: 'var(--fg)' }
                      : { background: 'var(--fg)', color: 'var(--bg)' }
                  }
                >
                  {plan.cta}
                </a>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.3}>
          <p className="text-center text-sm mt-10" style={{ color: 'var(--fg-muted)' }}>
            All prices are starting prices in Thai Baht. Final quote depends on scope.{' '}
            <a href="#contact" className="underline underline-offset-4" style={{ color: 'var(--fg)' }}>
              Let&apos;s discuss your project.
            </a>
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
