import Link from 'next/link'
import type { Metadata } from 'next'
import ROICalculator from '@/components/ROICalculator'

export const metadata: Metadata = {
  title: 'Resources - Nexmind Solutions',
  description: 'Case studies, whitepapers, ROI calculator, and educational resources for AI voice agents in customer service.',
}

export default function ResourcesPage() {
  const caseStudies = [
    {
      company: 'SaaS Company',
      industry: 'B2B SaaS',
      challenge: 'Support costs growing faster than revenue',
      result: '58% cost reduction, 2.5x faster response times',
      metrics: ['$45K/mo → $19K/mo support costs', '4-hour → 30-min avg response time', '92% customer satisfaction'],
    },
    {
      company: 'E-commerce Retailer',
      industry: 'Direct-to-Consumer',
      challenge: 'Handling holiday surge without hiring',
      result: 'Scaled 3x volume with no additional headcount',
      metrics: ['3,000 → 9,000 calls/month', 'Zero seasonal hiring', '24/7 coverage achieved'],
    },
    {
      company: 'Healthcare Provider',
      industry: 'Healthcare',
      challenge: 'HIPAA compliance + 24/7 scheduling',
      result: 'Compliant automation with 70% call deflection',
      metrics: ['HIPAA-compliant setup', '70% automation rate', 'Freed 3 FTEs for complex cases'],
    },
  ]

  const downloads = [
    {
      title: 'The Complete Guide to AI Voice Agents',
      type: 'PDF Guide',
      description: 'Everything you need to know about implementing AI voice agents in your customer service operation.',
      downloadUrl: '#',
    },
    {
      title: 'ROI Calculator Worksheet',
      type: 'Excel Template',
      description: 'Calculate your potential savings with AI voice agents. Includes formulas and industry benchmarks.',
      downloadUrl: '#',
    },
    {
      title: 'SaaS Support Playbook',
      type: 'PDF Playbook',
      description: 'Best practices for scaling SaaS customer support with AI. Includes real examples and templates.',
      downloadUrl: '#',
    },
  ]

  return (
    <main>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-blue-50/30 to-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-5xl font-extrabold tracking-tight text-[#0a2540] sm:text-6xl">
              Resources &{' '}
              <span className="bg-gradient-to-r from-[#007bff] to-[#0056b3] bg-clip-text text-transparent">
                Insights
              </span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Case studies, calculators, and guides to help you understand the ROI of AI voice agents for your business.
            </p>
          </div>
        </div>
      </section>

      {/* ROI Calculator */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold tracking-tight text-[#0a2540]">
              Calculate Your Potential Savings
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              See how much you could save with Nexmind AI voice agents
            </p>
          </div>
          <ROICalculator />
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold tracking-tight text-[#0a2540]">
              Customer Success Stories
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Real results from companies using Nexmind AI voice agents
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <div
                key={index}
                className="rounded-2xl bg-white p-8 shadow-md ring-1 ring-gray-200 hover:shadow-xl hover:ring-[#007bff]/20 transition-all duration-300"
              >
                <div className="mb-4">
                  <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-[#007bff] ring-1 ring-inset ring-blue-100">
                    {study.industry}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-[#0a2540] mb-4">
                  {study.company}
                </h3>
                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-700 mb-1">Challenge:</p>
                  <p className="text-base text-gray-600">{study.challenge}</p>
                </div>
                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-700 mb-1">Result:</p>
                  <p className="text-base font-semibold text-[#007bff]">{study.result}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-700 mb-2">Key Metrics:</p>
                  <ul className="space-y-2">
                    {study.metrics.map((metric, metricIndex) => (
                      <li key={metricIndex} className="flex items-start gap-x-2">
                        <svg className="h-5 w-5 flex-shrink-0 text-[#007bff]" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-sm text-gray-600">{metric}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/contact"
                  className="mt-6 block text-center rounded-lg bg-[#007bff] px-4 py-3 text-base font-semibold text-white hover:bg-[#0056b3] transition-colors"
                >
                  Read Full Case Study
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Downloads */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold tracking-tight text-[#0a2540]">
              Free Downloads & Guides
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Educational resources to help you make informed decisions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {downloads.map((download, index) => (
              <div
                key={index}
                className="rounded-2xl bg-gradient-to-br from-white to-blue-50/30 p-8 shadow-md ring-1 ring-gray-200 hover:shadow-xl transition-shadow"
              >
                <div className="mb-4">
                  <span className="inline-flex items-center rounded-full bg-[#007bff] px-3 py-1 text-sm font-semibold text-white">
                    {download.type}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#0a2540] mb-3">
                  {download.title}
                </h3>
                <p className="text-base text-gray-600 mb-6">
                  {download.description}
                </p>
                <Link
                  href={download.downloadUrl}
                  className="inline-flex items-center text-base font-semibold text-[#007bff] hover:text-[#0056b3] transition-colors"
                >
                  Download Now
                  <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                  </svg>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[#0a2540] to-[#007bff]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to See These Results for Yourself?
          </h2>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto mb-8">
            Schedule a personalized demo and we'll show you exactly how Nexmind can reduce your support costs.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-lg bg-white px-8 py-4 text-lg font-semibold text-[#0a2540] shadow-xl hover:bg-gray-50 hover:-translate-y-0.5 hover:shadow-2xl transition-all duration-200"
          >
            Schedule a Demo
            <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>
      </section>
    </main>
  )
}
