import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Integrations - Nexmind Solutions',
  description: 'Nexmind integrates seamlessly with your existing CRM, ticketing, and communication tools. Connect with Salesforce, HubSpot, Zendesk, and more.',
}

export default function IntegrationsPage() {
  const integrations = [
    {
      category: 'CRM Platforms',
      tools: [
        { name: 'Salesforce', description: 'Sync customer data, log calls, update records automatically', available: true },
        { name: 'HubSpot', description: 'Connect contacts, deals, and support tickets', available: true },
        { name: 'Pipedrive', description: 'Manage sales pipeline and customer interactions', available: true },
        { name: 'Microsoft Dynamics', description: 'Enterprise CRM integration for large organizations', available: true },
      ],
    },
    {
      category: 'Support & Ticketing',
      tools: [
        { name: 'Zendesk', description: 'Create tickets, update status, sync conversation history', available: true },
        { name: 'Intercom', description: 'Unified inbox for chat, email, and voice support', available: true },
        { name: 'Freshdesk', description: 'Ticket creation and customer context sync', available: true },
        { name: 'Help Scout', description: 'Customer support platform integration', available: true },
      ],
    },
    {
      category: 'Communication Tools',
      tools: [
        { name: 'Slack', description: 'Real-time alerts, notifications, and team collaboration', available: true },
        { name: 'Microsoft Teams', description: 'Enterprise communication and handoff workflows', available: true },
        { name: 'Twilio', description: 'Phone infrastructure and call routing', available: true },
        { name: 'Zoom Phone', description: 'Video and voice call integration', available: false },
      ],
    },
    {
      category: 'Analytics & Data',
      tools: [
        { name: 'Google Analytics', description: 'Track customer interactions and conversion funnels', available: true },
        { name: 'Mixpanel', description: 'Product analytics and user behavior tracking', available: true },
        { name: 'Segment', description: 'Customer data platform for unified tracking', available: true },
        { name: 'Amplitude', description: 'Advanced product analytics integration', available: false },
      ],
    },
  ]

  return (
    <main>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-blue-50/30 to-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-5xl font-extrabold tracking-tight text-[#0a2540] sm:text-6xl">
              Integrations That{' '}
              <span className="bg-gradient-to-r from-[#007bff] to-[#0056b3] bg-clip-text text-transparent">
                Just Work
              </span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Connect Nexmind with your existing tools in minutes. Native integrations with the platforms you already use every day.
            </p>
          </div>
        </div>
      </section>

      {/* Integration Benefits */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-[#007bff] text-white shadow-lg mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 16.875h3.375m0 0h3.375m-3.375 0V13.5m0 3.375v3.375M6 10.5h2.25a2.25 2.25 0 002.25-2.25V6a2.25 2.25 0 00-2.25-2.25H6A2.25 2.25 0 003.75 6v2.25A2.25 2.25 0 006 10.5zm0 9.75h2.25A2.25 2.25 0 0010.5 18v-2.25a2.25 2.25 0 00-2.25-2.25H6a2.25 2.25 0 00-2.25 2.25V18A2.25 2.25 0 006 20.25zm9.75-9.75H18a2.25 2.25 0 002.25-2.25V6A2.25 2.25 0 0018 3.75h-2.25A2.25 2.25 0 0013.5 6v2.25a2.25 2.25 0 002.25 2.25z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#0a2540] mb-2">No-Code Setup</h3>
              <p className="text-base text-gray-600">
                Connect integrations with a few clicks. No developers or IT tickets required.
              </p>
            </div>

            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-[#007bff] text-white shadow-lg mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#0a2540] mb-2">Real-Time Sync</h3>
              <p className="text-base text-gray-600">
                Data flows both ways in real-time. Always up-to-date, no manual syncing.
              </p>
            </div>

            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-[#007bff] text-white shadow-lg mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#0a2540] mb-2">Enterprise Security</h3>
              <p className="text-base text-gray-600">
                OAuth 2.0, encrypted connections, SOC 2 compliance. Your data is secure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Integration Categories */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold tracking-tight text-[#0a2540]">
              Connect With Your Favorite Tools
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Native integrations with 20+ platforms, with more added every month
            </p>
          </div>

          <div className="space-y-12">
            {integrations.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                <h3 className="text-2xl font-bold text-[#0a2540] mb-6">
                  {category.category}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {category.tools.map((tool, toolIndex) => (
                    <div
                      key={toolIndex}
                      className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-gray-200 hover:shadow-xl hover:ring-[#007bff]/20 transition-all duration-300"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-x-3 mb-2">
                            <h4 className="text-lg font-semibold text-[#0a2540]">
                              {tool.name}
                            </h4>
                            {tool.available ? (
                              <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                                Available
                              </span>
                            ) : (
                              <span className="inline-flex items-center rounded-full bg-yellow-50 px-2 py-1 text-xs font-medium text-yellow-700 ring-1 ring-inset ring-yellow-600/20">
                                Coming Soon
                              </span>
                            )}
                          </div>
                          <p className="text-base text-gray-600">
                            {tool.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Integration */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-white to-blue-50/30 p-10 shadow-xl ring-1 ring-gray-200 text-center">
            <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-[#007bff] text-white shadow-lg mx-auto mb-6">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-[#0a2540] mb-4">
              Need a Custom Integration?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Don't see your tool listed? We offer custom API integrations for Enterprise customers. Our team can build connections to any system with a REST API or webhook support.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-lg bg-[#007bff] px-8 py-4 text-lg font-semibold text-white shadow-lg hover:bg-[#0056b3] hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200"
            >
              Request Custom Integration
              <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[#0a2540] to-[#007bff]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            See Integrations in Action
          </h2>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto mb-8">
            Book a demo and we'll show you exactly how Nexmind connects with your existing tools in minutes.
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
