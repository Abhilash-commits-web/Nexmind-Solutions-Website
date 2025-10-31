export default function SocialProof() {
  const metrics = [
    {
      value: '15+',
      label: 'Active Customers',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
        </svg>
      )
    },
    {
      value: '$480K',
      label: 'Annual Run Rate',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
        </svg>
      )
    },
    {
      value: '60%',
      label: 'Avg. Cost Reduction',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
  ]

  return (
    <section className="py-20 sm:py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-4xl font-bold tracking-tight text-[#0a2540] sm:text-5xl">
            Trusted by Growing Companies
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Join leading businesses that are transforming their customer service with AI.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:gap-12">
          {metrics.map((metric, index) => (
            <div
              key={index}
              className="relative group"
            >
              <div className="relative flex flex-col items-center justify-center p-8 rounded-2xl bg-white shadow-lg ring-1 ring-gray-200 hover:shadow-2xl hover:ring-[#007bff]/30 transition-all duration-300">
                {/* Icon */}
                <div className="mb-4 flex items-center justify-center w-16 h-16 rounded-full bg-blue-50 text-[#007bff] group-hover:bg-[#007bff] group-hover:text-white transition-all duration-300">
                  {metric.icon}
                </div>

                {/* Metric Value */}
                <p className="text-5xl font-bold text-[#007bff] mb-2 group-hover:scale-110 transition-transform duration-300">
                  {metric.value}
                </p>

                {/* Label */}
                <p className="text-base font-medium text-gray-600 text-center">
                  {metric.label}
                </p>

                {/* Decorative gradient */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#007bff]/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
            </div>
          ))}
        </div>

        {/* Customer testimonial section */}
        <div className="mt-20 rounded-3xl bg-gradient-to-br from-blue-50 to-white p-12 shadow-xl">
          <div className="mx-auto max-w-3xl text-center">
            <svg className="mx-auto h-12 w-12 text-[#007bff] mb-6" fill="currentColor" viewBox="0 0 32 32">
              <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
            </svg>
            <blockquote className="text-xl font-medium text-gray-900 mb-6">
              "Nexmind has transformed our customer support operations. We've reduced costs by 55% while improving customer satisfaction scores. The AI agents handle routine inquiries flawlessly, allowing our team to focus on complex issues."
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#007bff] to-[#0056b3] flex items-center justify-center text-white font-bold text-lg">
                JD
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-900">John Doe</p>
                <p className="text-sm text-gray-600">VP of Operations, TechCorp</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
