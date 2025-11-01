'use client'

import { useEffect } from 'react'
import Link from 'next/link'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Application error:', error)
  }, [error])

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white via-blue-50/30 to-white">
      <div className="text-center px-6 max-w-2xl">
        <div className="mb-8">
          <div className="flex items-center justify-center w-20 h-20 rounded-full bg-red-100 mx-auto mb-6">
            <svg className="w-10 h-10 text-red-600" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
          </div>
          <h1 className="text-4xl font-extrabold text-[#0a2540] mb-4">
            Something went wrong
          </h1>
        </div>

        <p className="text-lg text-gray-600 mb-2">
          We're sorry, but something unexpected happened.
        </p>
        <p className="text-base text-gray-500 mb-8">
          Our team has been notified and is working to fix the issue.
        </p>

        {/* Error Details (only in development) */}
        {process.env.NODE_ENV === 'development' && (
          <div className="mb-8 p-4 bg-gray-100 rounded-lg text-left">
            <p className="text-sm font-mono text-gray-800 break-all">
              {error.message}
            </p>
            {error.digest && (
              <p className="text-xs text-gray-600 mt-2">
                Error ID: {error.digest}
              </p>
            )}
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={reset}
            className="rounded-lg bg-[#007bff] px-8 py-4 text-lg font-semibold text-white shadow-lg hover:bg-[#0056b3] hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="rounded-lg bg-white px-8 py-4 text-lg font-semibold text-[#0a2540] shadow-lg hover:shadow-xl hover:-translate-y-0.5 ring-1 ring-inset ring-gray-200 transition-all duration-200"
          >
            Go to Homepage
          </Link>
        </div>

        {/* Contact Support */}
        <div className="mt-12 p-6 bg-white rounded-lg shadow-md ring-1 ring-gray-200">
          <p className="text-sm text-gray-700 mb-2">
            Need help? Contact our support team:
          </p>
          <a
            href="mailto:info@nexmind.co.in"
            className="text-base font-semibold text-[#007bff] hover:underline"
          >
            info@nexmind.co.in
          </a>
        </div>
      </div>
    </main>
  )
}
