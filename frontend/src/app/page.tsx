'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div className="page-wrapper">
      {/* Header */}
      <header className="glass-card border-b border-white/10">
        <div className="container py-6">
          <div className="flex items-center gap-3">
            <svg className="w-8 h-8 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h1 className="text-2xl font-bold">
              Resume<span className="gradient-text">Craft</span>
            </h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="page-content flex items-center justify-center">
        <div className="container py-20">
          <div className="max-w-5xl mx-auto text-center space-y-16">
            {/* Hero Section */}
            <div className="space-y-8">
              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
                Build Your <span className="gradient-text">Perfect Resume</span>
              </h2>
              <p className="text-xl sm:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
                Create professional, eye-catching resumes with multiple stunning templates.
                Get feedback, make revisions, and download your perfect resume in minutes.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link
                href="/create"
                className="w-full sm:w-auto px-12 py-5 bg-gradient-to-r from-purple-600 to-purple-800 rounded-2xl font-semibold text-xl hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:-translate-y-1"
              >
                Create New Resume
              </Link>
              <Link
                href="/resumes"
                className="w-full sm:w-auto px-12 py-5 glass-card rounded-2xl font-semibold text-xl hover:bg-white/10 transition-all duration-300"
              >
                View My Resumes
              </Link>
            </div>

            {/* Features */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-8">
              <div className="glass-card p-10 rounded-3xl space-y-5 hover:border-purple-500/30 transition-all">
                <div className="w-16 h-16 bg-purple-600/20 rounded-2xl flex items-center justify-center mx-auto">
                  <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold">6 Beautiful Templates</h3>
                <p className="text-gray-400 text-lg leading-relaxed">Choose from modern, creative, tech, executive, minimalist, and bold designs</p>
              </div>

              <div className="glass-card p-10 rounded-3xl space-y-5 hover:border-purple-500/30 transition-all">
                <div className="w-16 h-16 bg-purple-600/20 rounded-2xl flex items-center justify-center mx-auto">
                  <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold">Comments & Feedback</h3>
                <p className="text-gray-400 text-lg leading-relaxed">Add comments, get suggestions, and make iterative improvements</p>
              </div>

              <div className="glass-card p-10 rounded-3xl space-y-5 hover:border-purple-500/30 transition-all sm:col-span-2 lg:col-span-1">
                <div className="w-16 h-16 bg-purple-600/20 rounded-2xl flex items-center justify-center mx-auto">
                  <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold">AI Enhancement</h3>
                <p className="text-gray-400 text-lg leading-relaxed">Automatically improve your content with powerful AI suggestions</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
