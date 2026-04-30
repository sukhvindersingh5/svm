import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserPlus, ArrowLeft, Mail, Lock, User, Briefcase, ChevronRight, ArrowRight } from 'lucide-react';
import API_BASE_URL from '../api';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Requester');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, role })
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || 'Signup failed.');
        setIsLoading(false);
        return;
      }
      
      login({ _id: data._id, name: data.name, email: data.email, role: data.role, token: data.token });

      if (data.role === 'Admin') navigate('/admin-dashboard');
      else if (data.role === 'Technician') navigate('/technician-dashboard');
      else navigate('/user-dashboard');
    } catch (err) {
      setError('Network error. Make sure the backend is running.');
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f0f15] py-6 px-4 sm:px-6 lg:px-8 relative overflow-hidden font-sans">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-600/15 blur-[120px] rounded-full z-0 pointer-events-none transition-opacity duration-1000"></div>
      <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-blue-500/10 blur-[100px] rounded-full z-0"></div>
      
      <div className="max-w-[400px] w-full relative z-10 scale-100 opacity-100 transform transition-all duration-500">
        {/* Back to Home Outside the Card */}
        <button
          onClick={() => navigate('/')}
          className="group flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-white transition-all mb-4 mx-auto w-fit active:scale-95"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span>Exit to Home Page</span>
        </button>

        <div className="bg-[#1a1a24]/60 backdrop-blur-3xl p-6 md:p-8 rounded-[2rem] shadow-2xl border border-white/5 relative group hover:border-white/10 transition-colors">
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-[2rem] pointer-events-none transition-opacity opacity-50 group-hover:opacity-100"></div>

          <div className="relative text-center mb-4">
            <div className="mx-auto h-12 w-12 bg-purple-500/20 text-purple-400 rounded-xl flex items-center justify-center shadow-2xl transition-all scale-100 hover:scale-110 mb-3 active:rotate-12">
              <UserPlus size={24} strokeWidth={2.5} />
            </div>
            
            <h2 className="text-lg font-black tracking-tighter text-white mb-0.5 leading-tight">
              Create Your <br className="sm:hidden" /> Account
            </h2>
            <p className="text-gray-500 text-[9px] font-bold uppercase tracking-[0.2em]">
              Join the future of local services
            </p>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2 text-[10px] font-black text-red-400 text-center mb-4 transition-all">
              {error}
            </div>
          )}

          <form className="space-y-3 relative" onSubmit={handleSignup}>
            <div className="grid grid-cols-1 gap-3">
              <div className="relative group col-span-full">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-600 group-focus-within:text-purple-400">
                  <User size={18} />
                </div>
                <input
                  type="text"
                  required
                  className="block w-full pl-12 pr-4 py-2.5 bg-[#111118] border border-white/5 rounded-xl text-xs font-bold text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500 transition-all"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-600 group-focus-within:text-purple-400">
                  <Mail size={18} />
                </div>
                <input
                  type="email"
                  required
                  className="block w-full pl-12 pr-4 py-2.5 bg-[#111118] border border-white/5 rounded-xl text-xs font-bold text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500 transition-all"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-600 group-focus-within:text-purple-400">
                  <Lock size={18} />
                </div>
                <input
                  type="password"
                  required
                  className="block w-full pl-12 pr-4 py-2.5 bg-[#111118] border border-white/5 rounded-xl text-xs font-bold text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500 transition-all"
                  placeholder="Create Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-600 group-focus-within:text-purple-400">
                  <Briefcase size={18} />
                </div>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="block w-full pl-12 pr-10 py-2.5 bg-[#111118] border border-white/5 rounded-xl text-xs font-bold text-gray-100 hover:text-white focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500 transition-all appearance-none cursor-pointer"
                >
                  <option value="Requester">Customer Account (Requester)</option>
                  <option value="Technician">Service Provider Account (Technician)</option>
                </select>
                <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-gray-600">
                  <ChevronRight size={18} className="rotate-90" />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 px-4 text-xs font-black text-white rounded-xl bg-purple-600 hover:bg-purple-700 active:scale-95 transition-all shadow-2xl shadow-purple-600/30 disabled:opacity-50 mt-1 flex items-center justify-center group"
            >
              {isLoading ? 'Creating Your Account...' : (
                <span className="flex items-center gap-2">
                  Complete Registration 
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </span>
              )}
            </button>

            <div className="border-t border-white/5 pt-4 text-center space-y-3">
              <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">
                Already part of SRM?{' '}
                <Link to="/login" className="text-purple-400 hover:text-purple-300 transition-colors ml-1 inline-flex items-center gap-1 group">
                  Login instead
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;
