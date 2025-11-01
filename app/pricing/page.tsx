import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pricing - Nexmind Solutions',
  description: 'Transparent, usage-based pricing for AI voice agents. Choose the plan that fits your business needs. Starting at $500/month with 14-day free pilot.',
}

export default function PricingPage() {
  const pricingTiers = [
    {
      name: 'Starter',
      price: '$500',
      period: '/month',
      usageRate: '$0.15/min',
      description: 'Perfect for small teams getting started with AI voice agents',
      features: [
        '500 included minutes',
        'Email support',
        'Basic analytics dashboard',
        'Standard integrations (HubSpot, Zendesk)',
        'Industry knowledge base',
        'Call recording & storage',
        '14-day pilot included',
      ],
      cta: 'Start Free Pilot',
      highlighted: false,
    },
    {
      name: 'Growth',
      price: '$1,500',
      period: '/month',
      usageRate: '$0.10/min',
      description: 'For growing companies scaling their customer support',
      features: [
        '2,000 included minutes',
        'Priority support via Slack',
        'Advanced analytics & insights',
        'Premium integrations (Salesforce, Intercom)',
        'Custom knowledge base training',
        'Sentiment analysis',
        'A/B testing framework',
        'Dedicated onboarding specialist',
      ],
      cta: 'Request Demo',
      highlighted: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      usageRate: '$0.08/min',
      description: 'Enterprise-grade solution with advanced features',
      features: [
        'Custom minute allocation',
        'Dedicated customer success manager',
        'White-label options',
        'Custom API access',
        'SLA guarantees (99.95% uptime)',
        'HIPAA & SOC 2 compliance',
        'Custom integrations',
        'Training & optimization workshops',
        'Multi-language support (40+ languages)',
      ],
      cta: 'Contact Sales',
      highlighted: false,
    },
  ]

  return (
    <main>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-blue-50/30 to-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-5xl font-extrabold tracking-tight text-[#0a2540] sm:text-6xl">
              Simple, Transparent{' '}
              <span className="bg-gradient-to-r from-[#007bff] to-[#0056b3] bg-clip-text text-transparent">
                Pricing
              </span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Pay only for what you use. No hidden fees, no surprises. Start with a 14-day free pilot to see the ROI for yourself.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {pricingTiers.map((tier, index) => (
              <div
                key={index}
                className={`relative flex flex-col rounded-3xl p-8 ${
                  tier.highlighted
                    ? 'bg-gradient-to-br from-[#007bff] to-[#0056b3] text-white shadow-2xl ring-2 ring-[#007bff] scale-105'
                    : 'bg-white shadow-md ring-1 ring-gray-200 hover:shadow-xl transition-shadow'
                }`}
              >
                {/* Popular Badge */}
                {tier.highlighted && (
                  <div className="absolute -top-5 left-0 right-0 mx-auto w-fit">
                    <span className="inline-flex items-center rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-[#007bff] shadow-lg">
                      ⭐ Most Popular
                    </span>
                  </div>
                )}

                {/* Tier Name */}
                <h3 className={`text-2xl font-bold ${tier.highlighted ? 'text-white' : 'text-[#0a2540]'}`}>
                  {tier.name}
                </h3>

                {/* Price */}
                <div className="mt-4 flex items-baseline gap-x-2">
                  <span className={`text-5xl font-extrabold tracking-tight ${tier.highlighted ? 'text-white' : 'text-[#0a2540]'}`}>
                    {tier.price}
                  </span>
                  {tier.period && (
                    <span className={`text-lg font-medium ${tier.highlighted ? 'text-blue-100' : 'text-gray-600'}`}>
                      {tier.period}
                    </span>
                  )}
                </div>

                {/* Usage Rate */}
                <p className={`mt-2 text-sm font-medium ${tier.highlighted ? 'text-blue-100' : 'text-gray-600'}`}>
                  {tier.usageRate} for additional usage
                </p>

                {/* Description */}
                <p className={`mt-6 text-base ${tier.highlighted ? 'text-blue-50' : 'text-gray-600'}`}>
                  {tier.description}
                </p>

                {/* Features */}
                <ul className="mt-8 space-y-3 flex-1">
                  {tier.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-x-3">
                      <svg
                        className={`h-6 w-6 flex-shrink-0 ${tier.highlighted ? 'text-white' : 'text-[#007bff]'}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className={`text-sm ${tier.highlighted ? 'text-white' : 'text-gray-600'}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Link
                  href="/contact"
                  className={`mt-8 block rounded-lg px-6 py-4 text-center text-base font-semibold shadow-lg transition-all duration-200 ${
                    tier.highlighted
                      ? 'bg-white text-[#007bff] hover:bg-gray-50 hover:-translate-y-0.5 hover:shadow-xl'
                      : 'bg-[#007bff] text-white hover:bg-[#0056b3] hover:-translate-y-0.5 hover:shadow-xl'
                  }`}
                >
                  {tier.cta}
                </Link>
              </div>
            ))}
          </div>

          {/* Annual Discount Note */}
          <div className="mt-12 text-center">
            <p className="text-base text-gray-600">
              💰 Save <span className="font-semibold text-[#007bff]">15-20%</span> with annual prepayment.{' '}
              <Link href="/contact" className="underline hover:text-[#007bff]">
                Contact us
              </Link>{' '}
              for details.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-[#0a2540] text-center mb-12">
              Frequently Asked Questions
            </h2>

            <div className="space-y-6">
              <div className="rounded-2xl bg-white p-6 shadow-md">
                <h3 className="text-lg font-semibold text-[#0a2540] mb-2">
                  What counts as a "minute"?
                </h3>
                <p className="text-base text-gray-600">
                  A minute is calculated based on the total duration of the call, from when the AI agent answers until the call ends (or is handed off to a human agent).
                </p>
              </div>

              <div className="rounded-2xl bg-white p-6 shadow-md">
                <h3 className="text-lg font-semibold text-[#0a2540] mb-2">
                  Can I switch plans later?
                </h3>
                <p className="text-base text-gray-600">
                  Absolutely! You can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle.
                </p>
              </div>

              <div className="rounded-2xl bg-white p-6 shadow-md">
                <h3 className="text-lg font-semibold text-[#0a2540] mb-2">
                  Is there a contract or commitment?
                </h3>
                <p className="text-base text-gray-600">
                  Starter and Growth plans are month-to-month with no long-term commitment. Enterprise plans typically involve 1-year contracts with volume discounts.
                </p>
              </div>

              <div className="rounded-2xl bg-white p-6 shadow-md">
                <h3 className="text-lg font-semibold text-[#0a2540] mb-2">
                  What's included in the 14-day free pilot?
                </h3>
                <p className="text-base text-gray-600">
                  The free pilot includes 200 minutes of usage, full platform access, integrations setup, and onboarding support to help you evaluate the platform risk-free.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#0a2540] to-[#007bff]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto mb-8">
            Join 15+ growing companies already reducing customer service costs by 40-60%. Start your free pilot today.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-lg bg-white px-8 py-4 text-lg font-semibold text-[#0a2540] shadow-xl hover:bg-gray-50 hover:-translate-y-0.5 hover:shadow-2xl transition-all duration-200"
          >
            Start Free 14-Day Pilot
            <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>
      </section>
    </main>
  )
}
