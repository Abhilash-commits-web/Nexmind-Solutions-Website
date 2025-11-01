export default function Loading() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-blue-50/30 to-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-20">
        {/* Hero Section Skeleton */}
        <div className="animate-pulse">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <div className="h-8 w-48 bg-gray-200 rounded-full mx-auto mb-6"></div>
            <div className="h-16 bg-gray-200 rounded-lg mb-6"></div>
            <div className="h-24 bg-gray-200 rounded-lg mb-8"></div>
            <div className="flex gap-4 justify-center">
              <div className="h-14 w-40 bg-gray-200 rounded-lg"></div>
              <div className="h-14 w-40 bg-gray-200 rounded-lg"></div>
            </div>
          </div>

          {/* Content Grid Skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="rounded-2xl bg-gray-200 h-64"></div>
            ))}
          </div>
        </div>

        {/* Loading Spinner */}
        <div className="flex items-center justify-center mt-12">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-gray-200 rounded-full"></div>
            <div className="absolute top-0 left-0 w-16 h-16 border-4 border-[#007bff] border-t-transparent rounded-full animate-spin"></div>
          </div>
        </div>
      </div>
    </main>
  )
}
