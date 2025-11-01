import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us - Nexmind Solutions',
  description: 'Learn about Nexmind Solutions, our mission to empower customer support teams with AI voice agents, and our vision for the future of customer service.',
}

export default function AboutPage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-blue-50/30 to-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-5xl font-extrabold tracking-tight text-[#0a2540] sm:text-6xl">
              We're Building the{' '}
              <span className="bg-gradient-to-r from-[#007bff] to-[#0056b3] bg-clip-text text-transparent">
                Future
              </span>{' '}
              of Customer Service
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Nexmind Solutions provides enterprise-grade AI voice agents that empower support teams, reduce costs, and delight customers 24/7.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Mission */}
            <div className="rounded-3xl bg-gradient-to-br from-white to-blue-50/30 p-10 shadow-lg ring-1 ring-gray-200">
              <div className="flex items-center gap-x-4 mb-6">
                <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-[#007bff] text-white shadow-lg">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-[#0a2540]">Our Mission</h2>
              </div>
              <p className="text-lg leading-relaxed text-gray-600">
                Provide enterprise-grade voice AI that <span className="font-semibold text-[#007bff]">empowers support teams</span>, not replaces them. We believe AI should handle repetitive tasks so humans can focus on complex, empathetic customer interactions.
              </p>
            </div>

            {/* Vision */}
            <div className="rounded-3xl bg-gradient-to-br from-white to-blue-50/30 p-10 shadow-lg ring-1 ring-gray-200">
              <div className="flex items-center gap-x-4 mb-6">
                <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-[#007bff] text-white shadow-lg">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-[#0a2540]">Our Vision</h2>
              </div>
              <p className="text-lg leading-relaxed text-gray-600">
                Become the go-to voice agent platform for mid-market and enterprise companies globally, powering <span className="font-semibold text-[#007bff]">10,000+ businesses</span> and handling <span className="font-semibold text-[#007bff]">100M+ conversations</span> annually by 2028.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Stats */}
      <section className="py-20 bg-gradient-to-br from-[#0a2540] to-[#007bff]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white">
              Growing Fast, Serving Well
            </h2>
            <p className="mt-4 text-lg text-blue-100">
              Early scaling stage with validated product-market fit
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <p className="text-5xl font-extrabold text-white">$480K</p>
              <p className="mt-2 text-base text-blue-100">Annual Run Rate</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-extrabold text-white">15+</p>
              <p className="mt-2 text-base text-blue-100">Active Customers</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-extrabold text-white">60%</p>
              <p className="mt-2 text-base text-blue-100">Cost Reduction</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-extrabold text-white">24/7</p>
              <p className="mt-2 text-base text-blue-100">AI Availability</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-[#0a2540] text-center mb-12">
            Our Story
          </h2>

          <div className="space-y-8 text-lg leading-relaxed text-gray-600">
            <p>
              Nexmind Solutions was born from a simple observation: customer support teams are drowning in repetitive inquiries while customers wait hours for simple answers. Meanwhile, support leaders face impossible choices between hiring costs and service quality.
            </p>

            <p>
              We saw an opportunity to leverage AI not to replace human agents, but to <span className="font-semibold text-[#007bff]">amplify their impact</span>. By handling routine inquiries, our AI voice agents free support teams to focus on complex problems that require empathy, creativity, and human judgment.
            </p>

            <p>
              Today, we're proud to serve 15+ growing companies, helping them reduce support costs by 40-60% while maintaining—and often improving—customer satisfaction. Our customers range from high-growth SaaS companies to established enterprises in healthcare, insurance, and e-commerce.
            </p>

            <p>
              As we scale toward our vision of powering 10,000+ businesses by 2028, we remain committed to our founding principle: <span className="font-semibold text-[#007bff]">AI should empower people, not replace them</span>.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-[#0a2540] text-center mb-12">
            Our Values
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-2xl bg-white p-8 shadow-md ring-1 ring-gray-200">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-[#007bff] text-white shadow-lg mb-4">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#0a2540] mb-2">Customer Obsession</h3>
              <p className="text-base text-gray-600">
                Every decision starts with "Will this help our customers succeed?" We measure success by customer outcomes, not features shipped.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-md ring-1 ring-gray-200">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-[#007bff] text-white shadow-lg mb-4">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#0a2540] mb-2">Move Fast, Build Quality</h3>
              <p className="text-base text-gray-600">
                Speed matters, but not at the expense of reliability. We ship quickly while maintaining enterprise-grade security and performance.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-md ring-1 ring-gray-200">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-[#007bff] text-white shadow-lg mb-4">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#0a2540] mb-2">Transparency & Trust</h3>
              <p className="text-base text-gray-600">
                We're honest about what AI can and can't do. Clear pricing, realistic expectations, and open communication always.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#0a2540] to-[#007bff]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Join Us on This Journey
          </h2>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto mb-8">
            Whether you're looking to reduce support costs, improve customer satisfaction, or scale without hiring, we'd love to help.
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
