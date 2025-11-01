import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI Voice Agents for SaaS Companies - Nexmind Solutions',
  description: 'Reduce SaaS support costs by 60% with AI voice agents. Handle billing questions, onboarding, tier changes, and technical support 24/7.',
}

export default function SaaSSolutionsPage() {
  const useCases = [
    {
      title: 'Billing & Subscription Support',
      description: 'Handle payment questions, upgrade/downgrade requests, invoice inquiries, and billing disputes instantly.',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
        </svg>
      ),
    },
    {
      title: 'User Onboarding & Training',
      description: 'Guide new users through setup, answer getting-started questions, and provide feature walkthroughs.',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
        </svg>
      ),
    },
    {
      title: 'Technical Support (Tier 1)',
      description: 'Resolve common technical issues, password resets, API troubleshooting, and integration questions.',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L16.25 21a2.25 2.25 0 003.18 0l2.44-2.44a2.25 2.25 0 000-3.18l-5.83-4.83m-3.59 5.28L7 20.78a2.25 2.25 0 01-3.18 0l-2.44-2.44a2.25 2.25 0 010-3.18l5.84-4.84m8.59 8.59L7.17 11.42M15 11l5-5m-9 9l-5 5" />
        </svg>
      ),
    },
    {
      title: 'Feature Requests & Feedback',
      description: 'Collect product feedback, log feature requests, and route enhancement suggestions to product teams.',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
        </svg>
      ),
    },
  ]

  const benefits = [
    {
      stat: '60%',
      label: 'Support Cost Reduction',
      description: 'Reduce headcount needs while handling more inquiries',
    },
    {
      stat: '2-4 weeks',
      label: 'Implementation Time',
      description: 'Go live fast with SaaS-specific templates',
    },
    {
      stat: '24/7',
      label: 'Always Available',
      description: 'Support customers across all time zones',
    },
    {
      stat: '85%+',
      label: 'Resolution Rate',
      description: 'Most common inquiries resolved without human',
    },
  ]

  return (
    <main>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-blue-50/30 to-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-[#007bff] ring-1 ring-inset ring-blue-100">
              Solutions for SaaS Companies
            </div>
            <h1 className="text-5xl font-extrabold tracking-tight text-[#0a2540] sm:text-6xl">
              AI Voice Agents Built for{' '}
              <span className="bg-gradient-to-r from-[#007bff] to-[#0056b3] bg-clip-text text-transparent">
                SaaS Support
              </span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Handle billing, onboarding, technical support, and feature requests with AI voice agents trained specifically for SaaS companies. Reduce costs by 60% while improving response times.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="w-full sm:w-auto rounded-lg bg-[#007bff] px-8 py-4 text-lg font-semibold text-white shadow-xl hover:bg-[#0056b3] hover:-translate-y-0.5 hover:shadow-2xl transition-all duration-200"
              >
                See a SaaS Demo
              </Link>
              <Link
                href="/pricing"
                className="w-full sm:w-auto rounded-lg bg-white px-8 py-4 text-lg font-semibold text-[#0a2540] shadow-lg hover:shadow-xl hover:-translate-y-0.5 ring-1 ring-inset ring-gray-200 transition-all duration-200"
              >
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SaaS Pain Points */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight text-[#0a2540]">
              Challenges SaaS Teams Face
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Growing SaaS companies struggle with support scaling, cost pressures, and 24/7 coverage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-2xl bg-gradient-to-br from-red-50 to-white p-8 shadow-md ring-1 ring-red-200">
              <h3 className="text-xl font-bold text-[#0a2540] mb-3">❌ Support Costs Eating Revenue</h3>
              <p className="text-base text-gray-600">
                Support teams often represent 20-30% of total costs. As you scale users, support costs scale linearly—or worse, exponentially during growth phases.
              </p>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-red-50 to-white p-8 shadow-md ring-1 ring-red-200">
              <h3 className="text-xl font-bold text-[#0a2540] mb-3">❌ Slow Response Times</h3>
              <p className="text-base text-gray-600">
                Customers expect instant answers. Long wait times lead to churn, especially for simple questions like billing or password resets.
              </p>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-red-50 to-white p-8 shadow-md ring-1 ring-red-200">
              <h3 className="text-xl font-bold text-[#0a2540] mb-3">❌ Repetitive Inquiries Burning Out Teams</h3>
              <p className="text-base text-gray-600">
                Support agents spend 70%+ of their time answering the same billing, onboarding, and feature questions. Burnout and turnover are high.
              </p>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-red-50 to-white p-8 shadow-md ring-1 ring-red-200">
              <h3 className="text-xl font-bold text-[#0a2540] mb-3">❌ Can't Afford 24/7 Coverage</h3>
              <p className="text-base text-gray-600">
                Global customers need support across time zones, but staffing round-the-clock is prohibitively expensive for most SaaS companies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight text-[#0a2540]">
              How SaaS Companies Use Nexmind
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              AI voice agents handle the repetitive 70% so your team can focus on complex, high-value support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {useCases.map((useCase, index) => (
              <div
                key={index}
                className="rounded-2xl bg-white p-8 shadow-md ring-1 ring-gray-200 hover:shadow-xl hover:ring-[#007bff]/20 transition-all duration-300"
              >
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-[#007bff] text-white shadow-lg">
                      {useCase.icon}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#0a2540] mb-2">
                      {useCase.title}
                    </h3>
                    <p className="text-base text-gray-600">
                      {useCase.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Stats */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight text-[#0a2540]">
              Results SaaS Teams See
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="rounded-2xl bg-gradient-to-br from-white to-blue-50/30 p-8 shadow-md ring-1 ring-gray-200 text-center"
              >
                <p className="text-5xl font-extrabold text-[#007bff] mb-2">{benefit.stat}</p>
                <p className="text-lg font-semibold text-[#0a2540] mb-2">{benefit.label}</p>
                <p className="text-sm text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#0a2540] to-[#007bff]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Scale Support Without Scaling Costs?
          </h2>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto mb-8">
            Join SaaS companies already using Nexmind to handle thousands of support calls while keeping headcount lean.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-lg bg-white px-8 py-4 text-lg font-semibold text-[#0a2540] shadow-xl hover:bg-gray-50 hover:-translate-y-0.5 hover:shadow-2xl transition-all duration-200"
          >
            Schedule a SaaS-Specific Demo
            <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>
      </section>
    </main>
  )
}
