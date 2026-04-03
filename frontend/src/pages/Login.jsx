import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogIn } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    
    // Mock login - in a real app, verify with backend
    // We'll extract the role from localStorage if they signed up previously
    const users = JSON.parse(localStorage.getItem('srm_users')) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      login({ email: user.email, name: user.name, role: user.role });
      
      // Redirect based on role
      if (user.role === 'Admin') navigate('/admin-dashboard');
      else if (user.role === 'Technician') navigate('/technician-dashboard');
      else navigate('/user-dashboard');
    } else {
      // Fallback dummy login for testing if no users exist
      alert('Invalid credentials. If testing, please sign up first!');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f0f15] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-[#1a1a24] p-8 rounded-xl shadow-2xl border border-white/5">
        <div>
          <div className="mx-auto h-12 w-12 bg-purple-500/20 text-purple-400 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/10">
            <LogIn size={24} />
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-white">
            Sign in to your account
          </h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <input
                type="email"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-3 border border-white/10 bg-[#111118] placeholder-gray-500 text-white rounded-t-md focus:outline-none focus:ring-purple-500 focus:border-purple-500 focus:z-10 sm:text-sm transition-colors"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <input
                type="password"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-3 border border-t-0 border-white/10 bg-[#111118] placeholder-gray-500 text-white rounded-b-md focus:outline-none focus:ring-purple-500 focus:border-purple-500 focus:z-10 sm:text-sm transition-colors"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-semibold rounded-md text-white bg-[#7c3aed] hover:bg-[#6d28d9] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#1a1a24] focus:ring-purple-500 shadow-lg shadow-purple-500/25 transition-all"
            >
              Sign in
            </button>
          </div>
          <div className="text-center mt-4">
            <span className="text-sm text-gray-400">
              Don't have an account?{' '}
              <Link to="/signup" className="font-medium text-purple-400 hover:text-purple-300 transition-colors">
                Sign up
              </Link>
            </span>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
