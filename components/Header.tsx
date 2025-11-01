'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200">
      <nav className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <div className="flex lg:flex-1">
            <Link href="/" className="text-2xl font-bold text-[#0a2540] hover:text-[#007bff] transition-colors">
              Nexmind
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:gap-x-8">
            <Link href="/solutions/saas" className="text-base font-medium text-gray-700 hover:text-[#007bff] transition-colors">
              Solutions
            </Link>
            <Link href="/pricing" className="text-base font-medium text-gray-700 hover:text-[#007bff] transition-colors">
              Pricing
            </Link>
            <Link href="/resources" className="text-base font-medium text-gray-700 hover:text-[#007bff] transition-colors">
              Resources
            </Link>
            <Link href="/integrations" className="text-base font-medium text-gray-700 hover:text-[#007bff] transition-colors">
              Integrations
            </Link>
            <Link href="/about" className="text-base font-medium text-gray-700 hover:text-[#007bff] transition-colors">
              About
            </Link>
          </div>

          {/* CTA Button - Desktop */}
          <div className="hidden lg:flex lg:flex-1 lg:justify-end">
            <Link
              href="/contact"
              className="rounded-lg bg-[#007bff] px-6 py-3 text-base font-semibold text-white shadow-lg hover:bg-[#0056b3] hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200"
            >
              Request a Demo
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              type="button"
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className="sr-only">Open main menu</span>
              {mobileMenuOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-6 border-t border-gray-200 mt-2">
            <div className="space-y-2 py-4">
              <Link
                href="/solutions/saas"
                className="block rounded-lg px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50"
                onClick={() => setMobileMenuOpen(false)}
              >
                Solutions
              </Link>
              <Link
                href="/pricing"
                className="block rounded-lg px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50"
                onClick={() => setMobileMenuOpen(false)}
              >
                Pricing
              </Link>
              <Link
                href="/resources"
                className="block rounded-lg px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50"
                onClick={() => setMobileMenuOpen(false)}
              >
                Resources
              </Link>
              <Link
                href="/integrations"
                className="block rounded-lg px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50"
                onClick={() => setMobileMenuOpen(false)}
              >
                Integrations
              </Link>
              <Link
                href="/about"
                className="block rounded-lg px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50"
                onClick={() => setMobileMenuOpen(false)}
              >
                About
              </Link>
            </div>
            <div className="py-4">
              <Link
                href="/contact"
                className="block rounded-lg bg-[#007bff] px-6 py-3 text-center text-base font-semibold text-white hover:bg-[#0056b3] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Request a Demo
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
