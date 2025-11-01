import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy - Nexmind Solutions',
  description: 'Nexmind Solutions privacy policy. Learn how we collect, use, and protect your data.',
}

export default function PrivacyPolicyPage() {
  return (
    <main className="py-20 bg-white">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <h1 className="text-4xl font-extrabold text-[#0a2540] mb-4">
          Privacy Policy
        </h1>
        <p className="text-base text-gray-600 mb-12">
          Last updated: October 30, 2025
        </p>

        <div className="prose prose-lg max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#0a2540] mb-4">1. Introduction</h2>
            <p className="text-base text-gray-700 leading-relaxed mb-4">
              Nexmind Solutions ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our AI voice agent platform and related services (the "Services").
            </p>
            <p className="text-base text-gray-700 leading-relaxed">
              By accessing or using our Services, you agree to this Privacy Policy. If you do not agree with the terms of this Privacy Policy, please do not access the Services.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#0a2540] mb-4">2. Information We Collect</h2>

            <h3 className="text-xl font-semibold text-[#0a2540] mb-3">2.1 Information You Provide</h3>
            <ul className="list-disc list-inside space-y-2 text-base text-gray-700 mb-6">
              <li>Account information (name, email, company name, phone number)</li>
              <li>Payment information (processed securely through third-party payment processors)</li>
              <li>Customer support interactions and correspondence</li>
              <li>Feedback and survey responses</li>
            </ul>

            <h3 className="text-xl font-semibold text-[#0a2540] mb-3">2.2 Information We Collect Automatically</h3>
            <ul className="list-disc list-inside space-y-2 text-base text-gray-700 mb-6">
              <li>Call recordings and transcripts (when using our AI voice agents)</li>
              <li>Usage data (features used, time spent, interaction patterns)</li>
              <li>Device information (IP address, browser type, operating system)</li>
              <li>Cookies and similar tracking technologies</li>
            </ul>

            <h3 className="text-xl font-semibold text-[#0a2540] mb-3">2.3 Information from Third Parties</h3>
            <ul className="list-disc list-inside space-y-2 text-base text-gray-700">
              <li>Data from integrated CRM and ticketing platforms (with your consent)</li>
              <li>Analytics providers and service partners</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#0a2540] mb-4">3. How We Use Your Information</h2>
            <p className="text-base text-gray-700 leading-relaxed mb-4">
              We use the information we collect for the following purposes:
            </p>
            <ul className="list-disc list-inside space-y-2 text-base text-gray-700">
              <li>Provide, operate, and improve our Services</li>
              <li>Process transactions and send transaction notifications</li>
              <li>Train and improve our AI models (using anonymized data)</li>
              <li>Provide customer support and respond to inquiries</li>
              <li>Send administrative information, updates, and security alerts</li>
              <li>Detect, prevent, and address technical issues or fraud</li>
              <li>Comply with legal obligations and enforce our Terms of Service</li>
              <li>Send marketing communications (with your consent, which you can withdraw anytime)</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#0a2540] mb-4">4. Data Sharing and Disclosure</h2>
            <p className="text-base text-gray-700 leading-relaxed mb-4">
              We do not sell your personal information. We may share your information in the following circumstances:
            </p>
            <ul className="list-disc list-inside space-y-2 text-base text-gray-700">
              <li><strong>Service Providers:</strong> Third-party vendors who perform services on our behalf (hosting, analytics, payment processing)</li>
              <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
              <li><strong>Legal Requirements:</strong> When required by law or to protect our rights, privacy, safety, or property</li>
              <li><strong>With Your Consent:</strong> When you explicitly authorize us to share your information</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#0a2540] mb-4">5. Data Security</h2>
            <p className="text-base text-gray-700 leading-relaxed">
              We implement industry-standard security measures to protect your information, including:
            </p>
            <ul className="list-disc list-inside space-y-2 text-base text-gray-700 mt-4">
              <li>Encryption of data in transit (TLS/SSL) and at rest (AES-256)</li>
              <li>SOC 2 Type II compliance and regular security audits</li>
              <li>Access controls and authentication mechanisms</li>
              <li>Regular security training for employees</li>
              <li>Incident response procedures</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#0a2540] mb-4">6. Data Retention</h2>
            <p className="text-base text-gray-700 leading-relaxed">
              We retain your information for as long as necessary to provide our Services and comply with legal obligations. Call recordings are stored according to your account settings (7 days to 2 years). You can request deletion of your data at any time by contacting us at info@nexmind.co.in.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#0a2540] mb-4">7. Your Rights</h2>
            <p className="text-base text-gray-700 leading-relaxed mb-4">
              Depending on your location, you may have the following rights:
            </p>
            <ul className="list-disc list-inside space-y-2 text-base text-gray-700">
              <li><strong>Access:</strong> Request a copy of your personal information</li>
              <li><strong>Correction:</strong> Request correction of inaccurate information</li>
              <li><strong>Deletion:</strong> Request deletion of your personal information</li>
              <li><strong>Portability:</strong> Request transfer of your data to another service</li>
              <li><strong>Opt-Out:</strong> Unsubscribe from marketing communications</li>
              <li><strong>Object:</strong> Object to processing of your information</li>
            </ul>
            <p className="text-base text-gray-700 leading-relaxed mt-4">
              To exercise these rights, contact us at info@nexmind.co.in.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#0a2540] mb-4">8. International Transfers</h2>
            <p className="text-base text-gray-700 leading-relaxed">
              Your information may be transferred to and processed in countries other than your country of residence. We ensure appropriate safeguards are in place to protect your information in accordance with this Privacy Policy and applicable law.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#0a2540] mb-4">9. Changes to This Privacy Policy</h2>
            <p className="text-base text-gray-700 leading-relaxed">
              We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new Privacy Policy on this page and updating the "Last updated" date. Continued use of our Services after changes constitutes acceptance of the updated Privacy Policy.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#0a2540] mb-4">10. Contact Us</h2>
            <p className="text-base text-gray-700 leading-relaxed">
              If you have questions about this Privacy Policy or our data practices, please contact us at:
            </p>
            <div className="mt-4 p-6 bg-gray-50 rounded-lg">
              <p className="text-base text-gray-700"><strong>Email:</strong> info@nexmind.co.in</p>
              <p className="text-base text-gray-700 mt-2"><strong>Data Protection Officer:</strong> info@nexmind.co.in</p>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
