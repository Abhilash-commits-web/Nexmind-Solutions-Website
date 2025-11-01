import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Terms of Service - Nexmind Solutions',
  description: 'Nexmind Solutions terms of service. Read the terms and conditions for using our AI voice agent platform.',
}

export default function TermsOfServicePage() {
  return (
    <main className="py-20 bg-white">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <h1 className="text-4xl font-extrabold text-[#0a2540] mb-4">
          Terms of Service
        </h1>
        <p className="text-base text-gray-600 mb-12">
          Last updated: October 30, 2025
        </p>

        <div className="prose prose-lg max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#0a2540] mb-4">1. Acceptance of Terms</h2>
            <p className="text-base text-gray-700 leading-relaxed">
              By accessing or using the Nexmind Solutions platform and services ("Services"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, you may not access or use the Services. These Terms apply to all users of the Services, including customers, partners, and visitors.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#0a2540] mb-4">2. Description of Services</h2>
            <p className="text-base text-gray-700 leading-relaxed mb-4">
              Nexmind Solutions provides an AI-powered voice agent platform that automates customer service interactions, including:
            </p>
            <ul className="list-disc list-inside space-y-2 text-base text-gray-700">
              <li>Inbound and outbound voice call handling</li>
              <li>Integration with CRM, ticketing, and communication platforms</li>
              <li>Real-time analytics and reporting</li>
              <li>Call recording and transcription services</li>
              <li>Knowledge base management and AI training tools</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#0a2540] mb-4">3. Account Registration and Security</h2>
            <p className="text-base text-gray-700 leading-relaxed mb-4">
              To use the Services, you must create an account. You agree to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-base text-gray-700">
              <li>Provide accurate, current, and complete information during registration</li>
              <li>Maintain the security of your account credentials</li>
              <li>Notify us immediately of any unauthorized access or security breaches</li>
              <li>Be responsible for all activities that occur under your account</li>
              <li>Not share your account credentials with third parties</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#0a2540] mb-4">4. Acceptable Use Policy</h2>
            <p className="text-base text-gray-700 leading-relaxed mb-4">
              You agree not to use the Services to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-base text-gray-700">
              <li>Violate any applicable laws or regulations</li>
              <li>Infringe on the intellectual property rights of others</li>
              <li>Transmit malicious code, viruses, or harmful content</li>
              <li>Harass, abuse, or harm others</li>
              <li>Engage in fraudulent activities or impersonation</li>
              <li>Attempt to gain unauthorized access to our systems or networks</li>
              <li>Use the Services for spam, unsolicited communications, or telemarketing without proper consent</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#0a2540] mb-4">5. Pricing and Payment</h2>
            <p className="text-base text-gray-700 leading-relaxed mb-4">
              Services are provided on a subscription basis with usage-based pricing. You agree to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-base text-gray-700">
              <li>Pay all fees as specified in your plan (Starter, Growth, or Enterprise)</li>
              <li>Provide valid payment information and keep it up to date</li>
              <li>Pay for usage beyond included minutes at the applicable per-minute rate</li>
              <li>Allow us to charge your payment method automatically for recurring fees</li>
            </ul>
            <p className="text-base text-gray-700 leading-relaxed mt-4">
              Fees are non-refundable except as required by law or as specified in your Enterprise agreement. We reserve the right to change pricing with 30 days' notice.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#0a2540] mb-4">6. Service Level Agreement (SLA)</h2>
            <p className="text-base text-gray-700 leading-relaxed mb-4">
              We strive to provide reliable Services with the following commitments:
            </p>
            <ul className="list-disc list-inside space-y-2 text-base text-gray-700">
              <li><strong>Uptime:</strong> 99.95% uptime guarantee for Enterprise customers</li>
              <li><strong>Support Response:</strong> Email support within 24 hours; Slack support (Growth+) within 4 hours</li>
              <li><strong>Data Backup:</strong> Daily backups with 30-day retention</li>
            </ul>
            <p className="text-base text-gray-700 leading-relaxed mt-4">
              SLA credits may apply for Enterprise customers in case of service interruptions. See your Enterprise agreement for details.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#0a2540] mb-4">7. Intellectual Property</h2>
            <p className="text-base text-gray-700 leading-relaxed mb-4">
              All rights, title, and interest in the Services, including software, design, content, and trademarks, are owned by Nexmind Solutions. You are granted a limited, non-exclusive, non-transferable license to use the Services in accordance with these Terms.
            </p>
            <p className="text-base text-gray-700 leading-relaxed">
              You retain ownership of your data (customer information, call recordings, etc.). By using the Services, you grant us a license to use your data solely to provide and improve the Services.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#0a2540] mb-4">8. Data Privacy and Security</h2>
            <p className="text-base text-gray-700 leading-relaxed">
              We are committed to protecting your data. Please review our <Link href="/legal/privacy" className="text-[#007bff] hover:underline">Privacy Policy</Link> and <Link href="/legal/security" className="text-[#007bff] hover:underline">Security page</Link> for information about how we collect, use, and protect your information.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#0a2540] mb-4">9. Termination</h2>
            <p className="text-base text-gray-700 leading-relaxed mb-4">
              You may terminate your account at any time by contacting support. We may suspend or terminate your access to the Services if:
            </p>
            <ul className="list-disc list-inside space-y-2 text-base text-gray-700">
              <li>You violate these Terms or our Acceptable Use Policy</li>
              <li>Your payment fails or your account is past due</li>
              <li>We are required to do so by law</li>
              <li>We discontinue the Services (with 90 days' notice)</li>
            </ul>
            <p className="text-base text-gray-700 leading-relaxed mt-4">
              Upon termination, you will lose access to the Services and your data may be deleted after 30 days.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#0a2540] mb-4">10. Limitation of Liability</h2>
            <p className="text-base text-gray-700 leading-relaxed">
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, NEXMIND SOLUTIONS SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUES, WHETHER INCURRED DIRECTLY OR INDIRECTLY. OUR TOTAL LIABILITY SHALL NOT EXCEED THE AMOUNT YOU PAID US IN THE 12 MONTHS PRECEDING THE CLAIM.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#0a2540] mb-4">11. Changes to Terms</h2>
            <p className="text-base text-gray-700 leading-relaxed">
              We may update these Terms from time to time. We will notify you of material changes by email or through the Services. Continued use of the Services after changes constitutes acceptance of the updated Terms.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#0a2540] mb-4">12. Contact Us</h2>
            <p className="text-base text-gray-700 leading-relaxed">
              If you have questions about these Terms, please contact us at:
            </p>
            <div className="mt-4 p-6 bg-gray-50 rounded-lg">
              <p className="text-base text-gray-700"><strong>Email:</strong> info@nexmind.co.in</p>
              <p className="text-base text-gray-700 mt-2"><strong>Support:</strong> info@nexmind.co.in</p>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
