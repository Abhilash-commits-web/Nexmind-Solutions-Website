'use client'

import { useState } from 'react'
import { submitContactForm } from '@/app/actions/contact'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    role: '',
    callVolume: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Clear error when user starts typing
    if (submitStatus === 'error') {
      setSubmitStatus('idle')
      setErrorMessage('')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')
    setErrorMessage('')

    try {
      const result = await submitContactForm(formData)

      if (result.success) {
        setSubmitStatus('success')
        setFormData({
          name: '',
          email: '',
          company: '',
          role: '',
          callVolume: '',
          message: '',
        })
        // Reset success message after 10 seconds
        setTimeout(() => setSubmitStatus('idle'), 10000)
      } else {
        setSubmitStatus('error')
        setErrorMessage(result.message)
      }
    } catch (error) {
      setSubmitStatus('error')
      setErrorMessage('Something went wrong. Please try again or email us at info@nexmind.co.in')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-semibold text-[#0a2540] mb-2">
          Full Name *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-base text-gray-900 placeholder-gray-400 focus:border-[#007bff] focus:ring-2 focus:ring-[#007bff]/20 transition-colors"
          placeholder="John Doe"
        />
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-sm font-semibold text-[#0a2540] mb-2">
          Work Email *
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-base text-gray-900 placeholder-gray-400 focus:border-[#007bff] focus:ring-2 focus:ring-[#007bff]/20 transition-colors"
          placeholder="john@company.com"
        />
      </div>

      {/* Company */}
      <div>
        <label htmlFor="company" className="block text-sm font-semibold text-[#0a2540] mb-2">
          Company Name *
        </label>
        <input
          type="text"
          id="company"
          name="company"
          value={formData.company}
          onChange={handleChange}
          required
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-base text-gray-900 placeholder-gray-400 focus:border-[#007bff] focus:ring-2 focus:ring-[#007bff]/20 transition-colors"
          placeholder="Your Company"
        />
      </div>

      {/* Role */}
      <div>
        <label htmlFor="role" className="block text-sm font-semibold text-[#0a2540] mb-2">
          Your Role *
        </label>
        <select
          id="role"
          name="role"
          value={formData.role}
          onChange={handleChange}
          required
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-base text-gray-900 focus:border-[#007bff] focus:ring-2 focus:ring-[#007bff]/20 transition-colors"
        >
          <option value="">Select your role</option>
          <option value="vp-customer-success">VP/Director of Customer Success</option>
          <option value="vp-operations">VP of Operations</option>
          <option value="cto">CTO / Tech Leader</option>
          <option value="cfo">CFO / Finance Leader</option>
          <option value="founder">Founder / CEO</option>
          <option value="other">Other</option>
        </select>
      </div>

      {/* Call Volume */}
      <div>
        <label htmlFor="callVolume" className="block text-sm font-semibold text-[#0a2540] mb-2">
          Monthly Inbound Call Volume
        </label>
        <select
          id="callVolume"
          name="callVolume"
          value={formData.callVolume}
          onChange={handleChange}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-base text-gray-900 focus:border-[#007bff] focus:ring-2 focus:ring-[#007bff]/20 transition-colors"
        >
          <option value="">Select volume</option>
          <option value="0-500">0-500 calls</option>
          <option value="500-2000">500-2,000 calls</option>
          <option value="2000-5000">2,000-5,000 calls</option>
          <option value="5000+">5,000+ calls</option>
        </select>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-[#0a2540] mb-2">
          How can we help?
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={4}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-base text-gray-900 placeholder-gray-400 focus:border-[#007bff] focus:ring-2 focus:ring-[#007bff]/20 transition-colors resize-none"
          placeholder="Tell us about your customer service challenges..."
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-[#007bff] px-8 py-4 text-lg font-semibold text-white shadow-lg hover:bg-[#0056b3] hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none"
      >
        {isSubmitting ? 'Submitting...' : 'Request Demo'}
      </button>

      {/* Success Message */}
      {submitStatus === 'success' && (
        <div className="rounded-lg bg-green-50 p-4 border border-green-200">
          <div className="flex items-center gap-x-3">
            <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm font-medium text-green-800">
              Thank you! We'll be in touch within 24 hours to schedule your demo.
            </p>
          </div>
        </div>
      )}

      {/* Error Message */}
      {submitStatus === 'error' && (
        <div className="rounded-lg bg-red-50 p-4 border border-red-200">
          <div className="flex items-center gap-x-3">
            <svg className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
            <p className="text-sm font-medium text-red-800">
              {errorMessage}
            </p>
          </div>
        </div>
      )}

      {/* Privacy Note */}
      <p className="text-xs text-gray-500">
        By submitting this form, you agree to our{' '}
        <a href="/legal/privacy" className="text-[#007bff] hover:underline">
          Privacy Policy
        </a>
        . We'll never share your information with third parties.
      </p>
    </form>
  )
}
