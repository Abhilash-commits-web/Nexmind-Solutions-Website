import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-blue-50/30 to-white py-20 sm:py-32">
      {/* Decorative background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 blur-3xl opacity-20">
          <div className="h-96 w-96 rounded-full bg-[#007bff]" />
        </div>
        <div className="absolute bottom-0 left-0 translate-y-12 -translate-x-12 blur-3xl opacity-20">
          <div className="h-96 w-96 rounded-full bg-[#0a2540]" />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-[#007bff] ring-1 ring-inset ring-blue-100">
            <span className="mr-2">🚀</span>
            Trusted by 15+ growing companies
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl font-extrabold tracking-tight text-[#0a2540] sm:text-6xl lg:text-7xl">
            AI Voice Agents that{' '}
            <span className="bg-gradient-to-r from-[#007bff] to-[#0056b3] bg-clip-text text-transparent">
              Empower Your Team
            </span>
            , Not Replace Them
          </h1>

          {/* Subheadline */}
          <p className="mt-8 text-lg sm:text-xl leading-relaxed text-gray-600 max-w-3xl mx-auto">
            Nexmind Solutions provides enterprise-grade voice AI that automates customer service interactions,
            reduces costs by{' '}
            <span className="font-semibold text-[#007bff]">40-60%</span>, and improves response consistency,{' '}
            <span className="font-semibold text-[#007bff]">24/7</span>.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="#contact"
              className="w-full sm:w-auto rounded-lg bg-[#007bff] px-8 py-4 text-lg font-semibold text-white shadow-xl hover:bg-[#0056b3] hover:-translate-y-0.5 hover:shadow-2xl transition-all duration-200"
            >
              Request a Demo
            </Link>
            <Link
              href="#how-it-works"
              className="w-full sm:w-auto rounded-lg bg-white px-8 py-4 text-lg font-semibold text-[#0a2540] shadow-lg hover:shadow-xl hover:-translate-y-0.5 ring-1 ring-inset ring-gray-200 transition-all duration-200"
            >
              See How It Works
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 grid grid-cols-3 gap-6 sm:gap-8 text-center">
            <div>
              <p className="text-3xl sm:text-4xl font-bold text-[#0a2540]">60%</p>
              <p className="mt-1 text-sm sm:text-base text-gray-600">Cost Reduction</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-bold text-[#0a2540]">24/7</p>
              <p className="mt-1 text-sm sm:text-base text-gray-600">Availability</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-bold text-[#0a2540]">$480K</p>
              <p className="mt-1 text-sm sm:text-base text-gray-600">Annual Run Rate</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
