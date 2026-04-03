import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, ShieldCheck, Clock, ArrowRight, Search, Calendar, Star, Wrench, Sparkles, Layers, Hammer, Leaf } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-white">
      {/* Hero Section */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center lg:pt-32">
        <h1 className="mx-auto max-w-4xl font-display text-5xl font-extrabold tracking-tight text-slate-900 sm:text-7xl">
          Service & Repair Marketplace
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg tracking-tight text-slate-700">
          A platform that connects service requests with skilled technicians for efficient repair and maintenance. Get your work done quickly and reliably.
        </p>
        <div className="mt-10 flex justify-center gap-x-6">
          <Link
            to="/signup"
            className="group inline-flex items-center justify-center rounded-full py-3 px-6 text-sm font-semibold focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 bg-primary-600 text-white hover:bg-primary-700 active:bg-primary-800 focus-visible:outline-primary-600 transition-all"
          >
            Get Started
            <ArrowRight className="ml-2 -mr-1 h-4 w-4" />
          </Link>
          <Link
            to="/login"
            className="group inline-flex ring-1 items-center justify-center rounded-full py-3 px-6 text-sm font-semibold focus:outline-none ring-slate-200 text-slate-700 hover:text-slate-900 hover:ring-slate-300 active:bg-slate-100 active:text-slate-600 focus-visible:outline-primary-600 focus-visible:ring-slate-300 transition-all"
          >
            Log In
          </Link>
        </div>
      </main>

      {/* Why Choose SRM? Section */}
      <section className="py-20 bg-[#111118]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-white sm:text-5xl">
              Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">SRM?</span>
            </h2>
            <p className="mt-4 text-gray-400 text-lg">
              We make finding and booking local services simple, safe, and reliable.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Find Local Services */}
            <div className="bg-[#1a1a24] rounded-2xl p-8 border border-white/5 transition-transform hover:-translate-y-1">
              <div className="flex justify-center mb-6">
                <div className="flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 text-white shadow-lg shadow-purple-500/30">
                  <Search size={28} />
                </div>
              </div>
              <h3 className="text-xl font-bold text-white text-center mb-4">Find Local<br />Services</h3>
              <p className="text-gray-400 text-center text-sm leading-relaxed">
                Discover trusted service providers in your area with advanced filtering options.
              </p>
            </div>
            {/* Easy Booking */}
            <div className="bg-[#1a1a24] rounded-2xl p-8 border border-white/5 transition-transform hover:-translate-y-1">
              <div className="flex justify-center mb-6">
                <div className="flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 text-white shadow-lg shadow-purple-500/30">
                  <Calendar size={28} />
                </div>
              </div>
              <h3 className="text-xl font-bold text-white text-center mb-4">Easy Booking</h3>
              <p className="text-gray-400 text-center text-sm leading-relaxed">
                Schedule appointments instantly with our real-time availability checking system.
              </p>
            </div>
            {/* Verified Reviews */}
            <div className="bg-[#1a1a24] rounded-2xl p-8 border border-white/5 transition-transform hover:-translate-y-1">
              <div className="flex justify-center mb-6">
                <div className="flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 text-white shadow-lg shadow-purple-500/30">
                  <Star size={28} />
                </div>
              </div>
              <h3 className="text-xl font-bold text-white text-center mb-4">Verified Reviews</h3>
              <p className="text-gray-400 text-center text-sm leading-relaxed">
                Read authentic reviews from verified customers to make informed decisions.
              </p>
            </div>
            {/* Secure & Reliable */}
            <div className="bg-[#1a1a24] rounded-2xl p-8 border border-white/5 transition-transform hover:-translate-y-1">
              <div className="flex justify-center mb-6">
                <div className="flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 text-white shadow-lg shadow-purple-500/30">
                  <ShieldCheck size={28} />
                </div>
              </div>
              <h3 className="text-xl font-bold text-white text-center mb-4">Secure & Reliable</h3>
              <p className="text-gray-400 text-center text-sm leading-relaxed">
                All providers are vetted for quality and payments are securely processed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Service Categories */}
      <section className="py-20 bg-[#0f0f15]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-white sm:text-5xl">Popular Service Categories</h2>
            <p className="mt-4 text-gray-400 text-lg">
              Find the right professional for any job, big or small.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="flex items-center bg-[#1a1a24] rounded-xl p-6 border border-white/5 cursor-pointer hover:bg-[#232330] transition-colors group">
              <Wrench className="text-gray-300 w-8 h-8 mr-6 group-hover:scale-110 transition-transform" />
              <div>
                <h3 className="text-white font-semibold text-lg">Plumbing</h3>
                <p className="text-gray-500 text-sm mt-1">240+ providers</p>
              </div>
            </div>
            <div className="flex items-center bg-[#1a1a24] rounded-xl p-6 border border-white/5 cursor-pointer hover:bg-[#232330] transition-colors group">
              <Sparkles className="text-yellow-500 w-8 h-8 mr-6 group-hover:scale-110 transition-transform" />
              <div>
                <h3 className="text-white font-semibold text-lg">House Cleaning</h3>
                <p className="text-gray-500 text-sm mt-1">180+ providers</p>
              </div>
            </div>
            <div className="flex items-center bg-[#1a1a24] rounded-xl p-6 border border-white/5 cursor-pointer hover:bg-[#232330] transition-colors group">
              <Zap className="text-orange-500 w-8 h-8 mr-6 group-hover:scale-110 transition-transform" />
              <div>
                <h3 className="text-white font-semibold text-lg">Electrical</h3>
                <p className="text-gray-500 text-sm mt-1">150+ providers</p>
              </div>
            </div>
            <div className="flex items-center bg-[#1a1a24] rounded-xl p-6 border border-white/5 cursor-pointer hover:bg-[#232330] transition-colors group">
              <Layers className="text-blue-400 w-8 h-8 mr-6 group-hover:scale-110 transition-transform" />
              <div>
                <h3 className="text-white font-semibold text-lg">Tutoring</h3>
                <p className="text-gray-500 text-sm mt-1">300+ providers</p>
              </div>
            </div>
            <div className="flex items-center bg-[#1a1a24] rounded-xl p-6 border border-white/5 cursor-pointer hover:bg-[#232330] transition-colors group">
              <Hammer className="text-purple-400 w-8 h-8 mr-6 group-hover:scale-110 transition-transform" />
              <div>
                <h3 className="text-white font-semibold text-lg">Appliance Repair</h3>
                <p className="text-gray-500 text-sm mt-1">160+ providers</p>
              </div>
            </div>
            <div className="flex items-center bg-[#1a1a24] rounded-xl p-6 border border-white/5 cursor-pointer hover:bg-[#232330] transition-colors group">
              <Leaf className="text-green-500 w-8 h-8 mr-6 group-hover:scale-110 transition-transform" />
              <div>
                <h3 className="text-white font-semibold text-lg">Gardening</h3>
                <p className="text-gray-500 text-sm mt-1">130+ providers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Our Users Say */}
      <section className="py-20 bg-[#111118]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-white sm:text-5xl">What Our Users Say</h2>
            <p className="mt-4 text-gray-400 text-lg">
              Thousands of happy customers and successful service providers.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#1a1a24] rounded-2xl p-8 border border-white/5 flex flex-col justify-between transition-transform hover:-translate-y-1">
              <div>
                <div className="flex text-yellow-500 mb-6 space-x-1">
                  <Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} />
                </div>
                <p className="text-gray-400 italic mb-8">
                  "Found an amazing plumber through SRM. The booking process was seamless and the service was top-notch!"
                </p>
              </div>
              <div>
                <h4 className="text-white font-bold">Sarah J.</h4>
                <p className="text-gray-500 text-sm mt-1">Homeowner</p>
              </div>
            </div>
            <div className="bg-[#1a1a24] rounded-2xl p-8 border border-white/5 flex flex-col justify-between transition-transform hover:-translate-y-1">
              <div>
                <div className="flex text-yellow-500 mb-6 space-x-1">
                  <Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} />
                </div>
                <p className="text-gray-400 italic mb-8">
                  "As an electrician, SRM has helped me grow my business significantly. The platform is easy to use and brings quality customers."
                </p>
              </div>
              <div>
                <h4 className="text-white font-bold">Mike C.</h4>
                <p className="text-gray-500 text-sm mt-1">Service Provider</p>
              </div>
            </div>
            <div className="bg-[#1a1a24] rounded-2xl p-8 border border-white/5 flex flex-col justify-between transition-transform hover:-translate-y-1">
              <div>
                <div className="flex text-yellow-500 mb-6 space-x-1">
                  <Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} />
                </div>
                <p className="text-gray-400 italic mb-8">
                  "SRM saved me so much time finding reliable tutoring services for my kids. Highly recommended!"
                </p>
              </div>
              <div>
                <h4 className="text-white font-bold">Emily D.</h4>
                <p className="text-gray-500 text-sm mt-1">Busy Parent</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ready to Get Started? */}
      <section className="py-20 relative bg-[#0f0f15] overflow-hidden">
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-4xl font-extrabold text-white sm:text-5xl">Ready to Get Started?</h2>
          <p className="mt-4 text-gray-400 text-lg max-w-2xl mx-auto">
            Join thousands of satisfied customers and grow your business with SRM.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/signup"
              className="inline-flex items-center justify-center rounded-lg py-3 px-8 text-sm font-semibold text-white bg-[#7c3aed] hover:bg-[#6d28d9] transition-all shadow-lg shadow-purple-500/25"
            >
              Find Services Now
            </Link>
            <Link
              to="/signup"
              className="inline-flex items-center justify-center rounded-lg py-3 px-8 text-sm font-semibold text-white bg-[#1a1a24] border border-white/10 hover:bg-[#232330] transition-all"
            >
              Become a Provider
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#111118] border-t border-white/5 py-12 relative z-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            SRM
          </div>
          <div className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} SRM. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
