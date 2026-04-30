import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API_BASE_URL from '../api';
import { LogIn, ArrowLeft, ShieldCheck, Mail, Lock, User, Terminal } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || 'Login failed.');
        setIsLoading(false);
        return;
      }

      if (isAdminMode && data.role !== 'Admin') {
        setError('This account does not have Admin access.');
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
    <div className="min-h-screen flex items-center justify-center bg-[#0f0f15] py-6 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative Blobs */}
      <div className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] blur-[140px] rounded-full z-0 transition-all duration-700 ${isAdminMode ? 'bg-yellow-600/10' : 'bg-purple-600/15'}`}></div>
      <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-blue-500/10 blur-[120px] rounded-full z-0"></div>
      
      <div className="max-w-[380px] w-full relative z-10">
        {/* Back Button Outside the Card */}
        <button
          onClick={() => navigate('/')}
          className="group flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-white transition-all mb-4 mx-auto w-fit"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span>Exit to Home Page</span>
        </button>

        <div className="bg-[#1a1a24]/60 backdrop-blur-3xl p-6 md:p-8 rounded-[2rem] shadow-2xl border border-white/5 relative group hover:border-white/10 transition-colors">
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-[2rem] pointer-events-none transition-opacity opacity-50 group-hover:opacity-100"></div>

          <div className="relative text-center">
            <div className={`mx-auto h-12 w-12 ${isAdminMode ? 'bg-yellow-500/20 text-yellow-400' : 'bg-purple-500/20 text-purple-400'} rounded-xl flex items-center justify-center shadow-2xl transition-all scale-100 hover:scale-110 mb-4`}>
              {isAdminMode ? <ShieldCheck size={24} strokeWidth={2.5} /> : <LogIn size={24} strokeWidth={2.5} />}
            </div>
            
            <h2 className="text-xl font-black tracking-tighter text-white mb-0.5">
              {isAdminMode ? 'Admin Access' : 'Sign In Now'}
            </h2>
            <p className="text-gray-500 text-[9px] font-bold uppercase tracking-[0.2em] mb-4">
              {isAdminMode ? 'Restricted Terminal' : 'Access your platform account'}
            </p>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2 text-[10px] font-bold text-red-400 text-center mb-4">
              {error}
            </div>
          )}

          <form className="space-y-3 relative" onSubmit={handleLogin}>
            <div className="space-y-4">
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-600 group-focus-within:text-purple-400">
                  <Mail size={18} />
                </div>
                <input
                  type="email"
                  required
                  className="block w-full pl-12 pr-4 py-3 bg-[#111118] border border-white/5 rounded-xl text-xs font-semibold text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500 transition-all"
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
                  className="block w-full pl-12 pr-4 py-3 bg-[#111118] border border-white/5 rounded-xl text-xs font-semibold text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500 transition-all"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 px-4 text-xs font-black text-white rounded-xl transition-all shadow-xl active:scale-95 disabled:opacity-50 ${isAdminMode ? 'bg-yellow-600 hover:bg-yellow-500 shadow-yellow-500/25' : 'bg-purple-600 hover:bg-purple-700 shadow-purple-600/25'}`}
            >
              {isLoading ? 'Processing...' : isAdminMode ? 'Authorize Access' : 'Sign In Account'}
            </button>

            <div className="border-t border-white/5 pt-6 text-center space-y-3">
              <button
                type="button"
                onClick={() => { setIsAdminMode(!isAdminMode); setError(''); }}
                className={`flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl text-[9px] font-black uppercase tracking-[0.2em] transition-all border ${isAdminMode ? 'border-white/10 text-gray-400 hover:text-purple-400' : 'border-yellow-500/20 text-yellow-500 hover:bg-yellow-500/5'}`}
              >
                {isAdminMode ? <User size={12} /> : <Terminal size={12} />}
                {isAdminMode ? 'Switch to Standard' : 'Login as Admin'}
              </button>

              <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">
                Don't have an account?{' '}
                <Link to="/signup" className="text-purple-400 hover:text-purple-300 transition-colors ml-1">
                  Create One
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
