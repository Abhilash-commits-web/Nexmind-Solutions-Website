import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Security & Compliance - Nexmind Solutions',
  description: 'Learn about Nexmind Solutions security practices, compliance certifications, and data protection measures. SOC 2, HIPAA, and PCI-DSS compliant.',
}

export default function SecurityPage() {
  const certifications = [
    {
      name: 'SOC 2 Type II',
      description: 'Independently audited for security, availability, and confidentiality controls',
      status: 'Certified',
    },
    {
      name: 'HIPAA Compliance',
      description: 'Healthcare-grade data protection for handling protected health information (PHI)',
      status: 'Available for Enterprise',
    },
    {
      name: 'PCI-DSS',
      description: 'Payment card industry data security standards for secure payment processing',
      status: 'Compliant',
    },
    {
      name: 'GDPR',
      description: 'EU General Data Protection Regulation compliance for European customers',
      status: 'Compliant',
    },
  ]

  const securityFeatures = [
    {
      title: 'Encryption at Rest and in Transit',
      description: 'All data is encrypted using AES-256 encryption at rest and TLS 1.3 in transit. End-to-end encryption for call recordings.',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
        </svg>
      ),
    },
    {
      title: 'Access Controls & Authentication',
      description: 'Multi-factor authentication (MFA), role-based access control (RBAC), and single sign-on (SSO) for Enterprise customers.',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
        </svg>
      ),
    },
    {
      title: 'Regular Security Audits',
      description: 'Annual SOC 2 audits, quarterly penetration testing, and continuous vulnerability scanning by third-party security firms.',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
      ),
    },
    {
      title: 'Data Backup & Recovery',
      description: 'Daily automated backups with 30-day retention, geo-redundant storage, and 99.99% data durability guarantee.',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
        </svg>
      ),
    },
    {
      title: 'Incident Response',
      description: '24/7 security monitoring, automated threat detection, and documented incident response procedures with <1 hour response time.',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0M3.124 7.5A8.969 8.969 0 015.292 3m13.416 0a8.969 8.969 0 012.168 4.5" />
        </svg>
      ),
    },
    {
      title: 'Data Redaction & Privacy',
      description: 'Automatic redaction of sensitive data (credit cards, SSNs) from recordings, customizable data retention policies, and GDPR/CCPA compliance.',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
  ]

  return (
    <main>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-blue-50/30 to-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-5xl font-extrabold tracking-tight text-[#0a2540] sm:text-6xl">
              Enterprise-Grade{' '}
              <span className="bg-gradient-to-r from-[#007bff] to-[#0056b3] bg-clip-text text-transparent">
                Security
              </span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Your data is protected by industry-leading security practices, compliance certifications, and continuous monitoring. Trust and transparency are at the core of everything we do.
            </p>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold tracking-tight text-[#0a2540]">
              Compliance & Certifications
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Independently audited and certified to meet the highest industry standards
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="rounded-2xl bg-gradient-to-br from-white to-blue-50/30 p-6 shadow-md ring-1 ring-gray-200 text-center"
              >
                <div className="mb-3">
                  <span className="inline-flex items-center rounded-full bg-green-50 px-3 py-1 text-sm font-semibold text-green-700 ring-1 ring-inset ring-green-600/20">
                    {cert.status}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#0a2540] mb-2">
                  {cert.name}
                </h3>
                <p className="text-sm text-gray-600">
                  {cert.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Features */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold tracking-tight text-[#0a2540]">
              Security Infrastructure
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Multi-layered security protecting your data at every step
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {securityFeatures.map((feature, index) => (
              <div
                key={index}
                className="rounded-2xl bg-white p-8 shadow-md ring-1 ring-gray-200 hover:shadow-xl hover:ring-[#007bff]/20 transition-all duration-300"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-[#007bff] text-white shadow-lg mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-[#0a2540] mb-2">
                  {feature.title}
                </h3>
                <p className="text-base text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Documentation */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-white to-blue-50/30 p-10 shadow-xl ring-1 ring-gray-200 text-center">
            <h2 className="text-3xl font-bold text-[#0a2540] mb-4">
              Need Security Documentation?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              We provide detailed security documentation, SOC 2 reports, and compliance attestations for Enterprise customers during the evaluation process.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-lg bg-[#007bff] px-8 py-4 text-lg font-semibold text-white shadow-lg hover:bg-[#0056b3] hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200"
            >
              Request Security Documentation
              <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
