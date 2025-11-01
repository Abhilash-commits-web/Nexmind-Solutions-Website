import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white via-blue-50/30 to-white">
      <div className="text-center px-6">
        <div className="mb-8">
          <h1 className="text-9xl font-extrabold text-[#0a2540] mb-4">404</h1>
          <div className="h-1 w-24 bg-gradient-to-r from-[#007bff] to-[#0056b3] mx-auto mb-8"></div>
        </div>

        <h2 className="text-3xl font-bold text-[#0a2540] mb-4">
          Page Not Found
        </h2>
        <p className="text-lg text-gray-600 max-w-md mx-auto mb-8">
          Sorry, we couldn't find the page you're looking for. It might have been moved or doesn't exist.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="rounded-lg bg-[#007bff] px-8 py-4 text-lg font-semibold text-white shadow-lg hover:bg-[#0056b3] hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200"
          >
            Go to Homepage
          </Link>
          <Link
            href="/contact"
            className="rounded-lg bg-white px-8 py-4 text-lg font-semibold text-[#0a2540] shadow-lg hover:shadow-xl hover:-translate-y-0.5 ring-1 ring-inset ring-gray-200 transition-all duration-200"
          >
            Contact Support
          </Link>
        </div>

        {/* Helpful Links */}
        <div className="mt-12">
          <p className="text-sm font-semibold text-gray-700 mb-4">Popular Pages:</p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
            <Link href="/pricing" className="text-[#007bff] hover:underline">
              Pricing
            </Link>
            <span className="text-gray-300">•</span>
            <Link href="/solutions/saas" className="text-[#007bff] hover:underline">
              Solutions
            </Link>
            <span className="text-gray-300">•</span>
            <Link href="/resources" className="text-[#007bff] hover:underline">
              Resources
            </Link>
            <span className="text-gray-300">•</span>
            <Link href="/about" className="text-[#007bff] hover:underline">
              About Us
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
