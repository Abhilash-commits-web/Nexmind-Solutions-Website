export default function CTA() {
  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-24">
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a2540] via-[#0a2540] to-[#007bff]">
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-300 rounded-full mix-blend-overlay filter blur-3xl animate-pulse delay-1000" />
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {/* Icon */}
          <div className="mb-8 inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm ring-1 ring-white/20">
            <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
            </svg>
          </div>

          {/* Heading */}
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl mb-6">
            Ready to See Nexmind in Action?
          </h2>

          {/* Description */}
          <p className="text-xl text-blue-100 mb-10 leading-relaxed">
            Schedule a live demo with one of our AI specialists to see how Nexmind can transform your customer support operations.
          </p>

          {/* CTA Button */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <a
              href="mailto:info@nexmind.co.in"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg bg-white px-8 py-4 text-lg font-semibold text-[#0a2540] shadow-2xl hover:bg-gray-50 hover:scale-105 transition-all duration-200"
            >
              <svg className="mr-3 w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
              </svg>
              Request a Live Demo
            </a>
            <a
              href="tel:+1234567890"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg bg-white/10 backdrop-blur-sm px-8 py-4 text-lg font-semibold text-white shadow-xl hover:bg-white/20 ring-1 ring-white/30 transition-all duration-200"
            >
              <svg className="mr-3 w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              Call Us Now
            </a>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-blue-200">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>14-day free trial</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Setup in minutes</span>
            </div>
          </div>
        </div>

        {/* Additional info cards */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="rounded-xl bg-white/10 backdrop-blur-sm p-6 ring-1 ring-white/20">
            <h3 className="text-lg font-semibold text-white mb-2">Quick Setup</h3>
            <p className="text-blue-100 text-sm">
              Get your AI agent up and running in under 30 minutes with our guided onboarding.
            </p>
          </div>
          <div className="rounded-xl bg-white/10 backdrop-blur-sm p-6 ring-1 ring-white/20">
            <h3 className="text-lg font-semibold text-white mb-2">Dedicated Support</h3>
            <p className="text-blue-100 text-sm">
              Our team is available 24/7 to help you maximize the value of your AI agents.
            </p>
          </div>
          <div className="rounded-xl bg-white/10 backdrop-blur-sm p-6 ring-1 ring-white/20">
            <h3 className="text-lg font-semibold text-white mb-2">Risk-Free Trial</h3>
            <p className="text-blue-100 text-sm">
              Try Nexmind for 14 days with no commitment. Cancel anytime if it's not right for you.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
