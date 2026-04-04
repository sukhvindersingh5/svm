import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, ShieldCheck, Clock, ArrowRight, Search, Calendar, Star, Wrench, Sparkles, Layers, Hammer, Leaf, Play, Plus } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-[calc(100vh-5rem)] bg-[#0f0f15] text-white">
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 overflow-hidden lg:pt-36 lg:pb-32">
        {/* Decorative elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-600/10 blur-[120px] rounded-full z-0 pointer-events-none"></div>
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-blue-500/10 blur-[100px] rounded-full z-0 pointer-events-none"></div>
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-purple-400 text-sm font-bold tracking-wide transition-transform hover:scale-105 mb-10 cursor-default">
            <Sparkles size={16} />
            <span>Modern Service Marketplace Platform</span>
          </div>
          
          <h1 className="mx-auto max-w-4xl font-black text-6xl tracking-tight leading-tight sm:text-8xl">
            Reliable Services <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-purple-500 to-pink-600">
              When You Need It.
            </span>
          </h1>
          
          <p className="mx-auto mt-10 max-w-2xl text-xl text-gray-400 leading-relaxed font-medium">
            Find expert technicians, schedule in seconds, and get quality work done. The ultimate hub for all your maintenance and repair needs.
          </p>
          
          <div className="mt-14 flex flex-col sm:flex-row justify-center gap-6">
            <Link
              to="/signup"
              className="group inline-flex items-center justify-center rounded-2xl py-4 px-8 text-base font-bold bg-purple-600 text-white hover:bg-purple-700 shadow-xl shadow-purple-600/20 active:scale-95 transition-all"
            >
              Get Started Now
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center justify-center rounded-2xl py-4 px-8 text-base font-bold bg-white/5 border border-white/10 text-white hover:bg-white/10 active:scale-95 transition-all"
            >
              Sign In
            </Link>
          </div>

          {/* Quick Metrics */}
          <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-4 px-4">
            {[
              { label: 'Technicians', val: '5k+', icon: <Wrench className="text-purple-400" size={18} /> },
              { label: 'Resolved', val: '50k+', icon: <Zap className="text-yellow-400" size={18} /> },
              { label: 'Locations', val: '120+', icon: <Layers className="text-blue-400" size={18} /> },
              { label: 'Rating', val: '4.8/5', icon: <Star className="text-pink-400" fill="currentColor" size={18} /> }
            ].map((m, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors text-left flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-black tracking-tighter text-white">{m.val}</span>
                  {m.icon}
                </div>
                <span className="text-gray-500 text-xs font-bold uppercase tracking-widest">{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Categories Wrapper */}
      <div className="bg-[#111118]">
        {/* Why Choose SRM? Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <span className="text-purple-500 font-black tracking-widest text-xs uppercase mb-4 block">Our Advantage</span>
              <h2 className="text-5xl font-black text-white sm:text-6xl mb-6">
                Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">SRM?</span>
              </h2>
              <p className="mt-4 text-gray-400 text-lg max-w-2xl mx-auto font-medium leading-relaxed">
                We've built a platform that removes the friction from finding and booking local services.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: <Search size={28} />, title: 'Find Local\nServices', desc: 'Discover trusted providers in your area with precision filtering.' },
                { icon: <Calendar size={28} />, title: 'Easy Booking', desc: 'Schedule appointments in clicks with real-time availability.' },
                { icon: <Star size={28} />, title: 'Verified Reviews', desc: 'Real feedback from real customers you can actually trust.' },
                { icon: <ShieldCheck size={28} />, title: 'Secure System', desc: 'Vetted professionals and encrypted data for absolute peace of mind.' }
              ].map((f, i) => (
                <div key={i} className="group bg-[#1a1a24] rounded-[2rem] p-10 border border-white/5 transition-all hover:bg-[#1e1e2c] hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-600/5">
                  <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-700 text-white shadow-lg shadow-purple-500/30 mb-8 transition-transform group-hover:scale-110">
                    {f.icon}
                  </div>
                  <h3 className="text-xl font-black text-white mb-4 whitespace-pre-line tracking-tight leading-tight">{f.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed font-medium">
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Popular Service Categories */}
        <section className="py-24 bg-[#0f0f15]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div className="text-left">
                <span className="text-purple-500 font-black tracking-widest text-xs uppercase mb-4 block">Categories</span>
                <h2 className="text-5xl font-black text-white sm:text-6xl tracking-tight">Expert Services</h2>
              </div>
              <p className="text-gray-500 text-lg font-medium max-w-md">
                Browse our most requested service domains curated by experts.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: <Wrench className="text-gray-400" size={32} />, title: 'Plumbing', count: '240' },
                { icon: <Sparkles className="text-yellow-500" size={32} />, title: 'House Cleaning', count: '180' },
                { icon: <Zap className="text-orange-500" size={32} />, title: 'Electrical', count: '150' },
                { icon: <Layers className="text-blue-400" size={32} />, title: 'Tutoring', count: '300' },
                { icon: <Hammer className="text-purple-400" size={32} />, title: 'Appliance Repair', count: '160' },
                { icon: <Leaf className="text-green-500" size={32} />, title: 'Gardening', count: '130' }
              ].map((c, idx) => (
                <div key={idx} className="flex items-center bg-[#1a1a24] rounded-3xl p-8 border border-white/5 cursor-pointer hover:bg-[#232330] transition-all hover:scale-[1.02] group">
                  <div className="bg-white/5 p-4 rounded-2xl mr-6 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                    {c.icon}
                  </div>
                  <div>
                    <h3 className="text-white font-black text-xl tracking-tight mb-1">{c.title}</h3>
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">{c.count}+ Providers</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What Our Users Say */}
        <section className="py-24 bg-[#111118]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <span className="text-purple-500 font-black tracking-widest text-xs uppercase mb-4 block">Testimonials</span>
              <h2 className="text-5xl font-black text-white sm:text-6xl">User Experience</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: 'Manpreet singh.', role: 'Homeowner', text: '"Found an amazing plumber through SRM. The booking process was seamless and the service was top-notch!"' },
                { name: 'Arshdeep singh.', role: 'Service Provider', text: '"As an electrician, SRM has helped me grow my business significantly. The platform is quality."' },
                { name: 'Amritpal singh', role: 'Busy Parent', text: '"SRM saved me so much time finding reliable tutoring services for my kids. Highly recommended!"' }
              ].map((t, idx) => (
                <div key={idx} className="bg-[#1a1a24] rounded-[2.5rem] p-12 border border-white/5 flex flex-col justify-between transition-all hover:-translate-y-2">
                  <div>
                    <div className="flex text-purple-500 mb-8 space-x-1">
                      {[1,2,3,4,5].map(s => <Star key={s} fill="currentColor" size={20} />)}
                    </div>
                    <p className="text-gray-400 text-lg leading-relaxed font-medium mb-10">
                      {t.text}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-purple-500 to-pink-600"></div>
                    <div>
                      <h4 className="text-white font-black text-lg tracking-tight">{t.name}</h4>
                      <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ready to Get Started? */}
        <section className="py-16 relative bg-[#0f0f15] overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px]"></div>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-[2.5rem] p-10 md:p-14 border border-white/10 text-center backdrop-blur-3xl overflow-hidden relative">
              <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-purple-500/20 blur-[100px] rounded-full"></div>
              
              <h2 className="text-3xl font-black text-white sm:text-5xl mb-6 leading-tight text-center">Ready to Get Started?</h2>
              <p className="mt-2 text-gray-400 text-base max-w-xl mx-auto font-medium mb-10 leading-relaxed">
                Join thousands of satisfied customers and premium service providers who've already switched to SRM.
              </p>
              
              <div className="flex flex-col sm:flex-row justify-center gap-6">
                <Link
                  to="/signup"
                  className="inline-flex items-center justify-center rounded-xl py-3 px-6 text-sm font-black text-white bg-purple-600 hover:bg-purple-700 transition-all shadow-2xl shadow-purple-600/30 hover:scale-105"
                >
                  Join as User
                </Link>
                <Link
                  to="/signup"
                  className="inline-flex items-center justify-center rounded-xl py-3 px-6 text-sm font-black text-white bg-white/5 border border-white/10 hover:bg-white/10 transition-all hover:scale-105"
                >
                  Join as Provider
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-[#111118] border-t border-white/5 py-16 relative z-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-10">
              <div className="flex items-center gap-3">
                <div className="bg-purple-600 p-2 rounded-lg">
                  <Wrench className="text-white" size={24} />
                </div>
                <span className="text-3xl font-black tracking-tighter text-white">SRM</span>
              </div>
              
              <div className="flex gap-10">
                <Link to="/login" className="text-gray-500 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest">Login</Link>
                <Link to="/signup" className="text-gray-500 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest">Signup</Link>
              </div>
            </div>
            <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
              <p className="text-gray-600 text-xs font-bold tracking-widest uppercase">
                &copy; {new Date().getFullYear()} SRM Platform. All rights reserved.
              </p>
              <div className="flex gap-6">
                {['Twitter', 'GitHub', 'Discord'].map(s => (
                  <span key={s} className="text-gray-600 text-[10px] font-black uppercase tracking-[0.2em] cursor-pointer hover:text-purple-400 transition-colors">{s}</span>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default LandingPage;
