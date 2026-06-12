import Link from 'next/link';
import { Home } from 'lucide-react';
import Navbar from '@/components/layout/navbar';
export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-neutral-50 to-neutral-100 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-2xl w-full text-center animate-slide-up">
        {/* Error code */}
        <div className="mb-8">
          <h1 className="text-9xl sm:text-[150px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-black to-neutral-600 leading-none mb-4">
            404
          </h1>
          <div className="flex items-center justify-center gap-2 text-neutral-500 text-lg font-medium">
            <div className="w-8 h-px bg-gradient-to-r from-transparent via-neutral-300 to-transparent"></div>
            <span>Page not found</span>
            <div className="w-8 h-px bg-gradient-to-r from-transparent via-neutral-300 to-transparent"></div>
          </div>
        </div>

        {/* Message */}
        <div className="mb-12 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-4">
            Oops! You&apos;ve wandered off the map
          </h2>
          <p className="text-lg text-neutral-600 leading-relaxed">
            The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-black text-white font-semibold rounded-full hover:bg-neutral-900 transition-all duration-300 transform hover:scale-105 active:scale-95 group"
          >
            <Home className="w-5 h-5" />
            <span>Back to Home</span>
          </Link>
          {/* <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-white text-black font-semibold border-2 border-neutral-200 rounded-full hover:border-black hover:bg-neutral-50 transition-all duration-300 transform hover:scale-105 active:scale-95"
          >
            <span>Browse All Pages</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link> */}
        </div>

        {/* Helpful links */}
        <div className="mt-16 animate-slide-up" style={{ animationDelay: '0.6s' }}>
          <p className="text-sm text-neutral-500 mb-6">Quick links:</p>
          <div className="flex flex-wrap gap-4 justify-center">
            {['Templates'].map((link, i) => (
              <Link
                key={link}
                href="/templates"
                className="text-neutral-600 hover:text-black font-medium transition-colors duration-300 relative group"
              >
                {link}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
          </div>
        </div>

        {/* Error code detail */}
        <div className="mt-12 pt-12 border-t border-neutral-200 animate-slide-up" style={{ animationDelay: '0.8s' }}>
          <p className="text-xs text-neutral-400 tracking-widest uppercase">
            Error Code: 404 Not Found
          </p>
        </div>
      </div>
    </div>
  );
}
