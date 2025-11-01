import type { Metadata } from 'next'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  title: 'Contact Us - Nexmind Solutions',
  description: 'Get in touch with Nexmind Solutions. Schedule a demo, ask questions, or learn how AI voice agents can transform your customer service.',
}

export default function ContactPage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-blue-50/30 to-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-5xl font-extrabold tracking-tight text-[#0a2540] sm:text-6xl">
              Let's{' '}
              <span className="bg-gradient-to-r from-[#007bff] to-[#0056b3] bg-clip-text text-transparent">
                Transform
              </span>{' '}
              Your Customer Service
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Schedule a 30-minute demo to see how Nexmind AI voice agents can reduce your support costs by 40-60% while improving customer satisfaction.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left Column - Form */}
            <div>
              <h2 className="text-3xl font-bold text-[#0a2540] mb-6">
                Request a Demo
              </h2>
              <p className="text-base text-gray-600 mb-8">
                Fill out the form below and our team will reach out within 24 hours to schedule your personalized demo.
              </p>
              <ContactForm />
            </div>

            {/* Right Column - Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-[#0a2540] mb-4">
                  What to Expect
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-x-3">
                    <svg className="h-6 w-6 flex-shrink-0 text-[#007bff]" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <p className="font-semibold text-[#0a2540]">30-Minute Personalized Demo</p>
                      <p className="text-sm text-gray-600">See Nexmind in action with use cases tailored to your industry</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-x-3">
                    <svg className="h-6 w-6 flex-shrink-0 text-[#007bff]" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <p className="font-semibold text-[#0a2540]">ROI Analysis</p>
                      <p className="text-sm text-gray-600">We'll calculate your potential cost savings and payback period</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-x-3">
                    <svg className="h-6 w-6 flex-shrink-0 text-[#007bff]" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <p className="font-semibold text-[#0a2540]">14-Day Free Pilot</p>
                      <p className="text-sm text-gray-600">Test Nexmind with real customer calls before committing</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-x-3">
                    <svg className="h-6 w-6 flex-shrink-0 text-[#007bff]" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <p className="font-semibold text-[#0a2540]">No Pressure</p>
                      <p className="text-sm text-gray-600">Our team is here to help, not to push. No hard sell.</p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Contact Info */}
              <div className="rounded-2xl bg-gradient-to-br from-blue-50 to-white p-8 shadow-md ring-1 ring-gray-200">
                <h3 className="text-xl font-bold text-[#0a2540] mb-4">
                  Other Ways to Reach Us
                </h3>
                <div className="flex items-center gap-x-3">
                  <svg className="h-6 w-6 text-[#007bff]" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Email</p>
                    <a href="mailto:info@nexmind.co.in" className="text-base font-semibold text-[#007bff] hover:text-[#0056b3]">
                      info@nexmind.co.in
                    </a>
                  </div>
                </div>
              </div>

              {/* Trust Indicators */}
              <div className="rounded-2xl bg-gradient-to-br from-[#0a2540] to-[#007bff] p-8 text-white">
                <h3 className="text-xl font-bold mb-4">
                  Join 15+ Growing Companies
                </h3>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-3xl font-bold">$480K</p>
                    <p className="text-sm text-blue-100">Annual Run Rate</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold">60%</p>
                    <p className="text-sm text-blue-100">Cost Reduction</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold">24/7</p>
                    <p className="text-sm text-blue-100">Availability</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
