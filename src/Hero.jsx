export const Hero = () => {
  return (
    <section className="relative py-20 px-6 text-center">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20" />

      <div className="relative max-w-4xl mx-auto">
        {/* Main Icon */}
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg mb-6">
            {/* FileUp icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-8 h-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 16v-8m0 0l-3 3m3-3l3 3M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
          Share Files
          <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent block">
            Instantly
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
          Upload, share, and download files in seconds. No accounts, no hassle, just pure simplicity.
        </p>

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {/* Secure & Private */}
          <div className="p-6 border rounded-lg shadow-sm hover:shadow-md transition">
            {/* Shield icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-8 h-8 text-blue-500 mb-4 mx-auto"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 4v5c0 5-3.5 9-7 9s-7-4-7-9V7l7-4z" />
            </svg>
            <h3 className="font-semibold mb-2">Secure & Private</h3>
            <p className="text-sm text-gray-500">
              Files auto-delete after 10 minutes for maximum privacy
            </p>
          </div>

          {/* Lightning Fast */}
          <div className="p-6 border rounded-lg shadow-sm hover:shadow-md transition">
            {/* Zap icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-8 h-8 text-yellow-500 mb-4 mx-auto"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <h3 className="font-semibold mb-2">Lightning Fast</h3>
            <p className="text-sm text-gray-500">
              Instant uploads with real-time progress tracking
            </p>
          </div>

          {/* No Sign-Up */}
          <div className="p-6 border rounded-lg shadow-sm hover:shadow-md transition">
            {/* Clock icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-8 h-8 text-green-500 mb-4 mx-auto"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="font-semibold mb-2">No Sign-Up</h3>
            <p className="text-sm text-gray-500">
              Start sharing immediately without any registration
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
