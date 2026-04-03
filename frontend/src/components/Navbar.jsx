import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Wrench, LogOut, LayoutDashboard, User } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getDashboardLink = () => {
    if (!user) return '/';
    if (user.role === 'Admin') return '/admin-dashboard';
    if (user.role === 'Technician') return '/technician-dashboard';
    return '/user-dashboard';
  };

  return (
    <nav className="bg-[#0f0f15]/80 backdrop-blur-md sticky top-0 z-50 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="bg-purple-600 text-white p-2.5 rounded-xl shadow-lg shadow-purple-600/20 group-hover:scale-110 transition-transform duration-300">
                <Wrench size={22} strokeWidth={2.5} />
              </div>
              <span className="font-black text-2xl tracking-tighter text-white hidden sm:block">
                SRM
              </span>
            </Link>
          </div>
          <div className="flex items-center space-x-6">
            {user ? (
              <>
                <Link 
                  to={getDashboardLink()} 
                  className="flex items-center gap-2 text-gray-300 hover:text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all hover:bg-white/5"
                >
                  <LayoutDashboard size={18} />
                  Dashboard
                </Link>
                <div className="flex items-center gap-5 ml-4 pl-6 border-l border-white/10">
                  <div className="hidden md:flex flex-col items-end">
                    <span className="text-sm font-bold text-white leading-none">
                      {user.name}
                    </span>
                    <span className="text-[10px] uppercase tracking-widest text-purple-400 font-black mt-1">
                      {user.role}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 text-gray-400 hover:text-red-400 hover:bg-red-400/10 transition-all border border-white/5"
                    title="Logout"
                  >
                    <LogOut size={20} />
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link 
                  to="/login"
                  className="text-gray-300 hover:text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all hover:bg-white/5"
                >
                  Log in
                </Link>
                <Link
                  to="/signup"
                  className="bg-purple-600 text-white hover:bg-purple-700 px-6 py-2.5 rounded-xl text-sm font-bold transition-all shadow-lg shadow-purple-600/25 hover:shadow-purple-600/40 cursor-pointer active:scale-95"
                >
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
