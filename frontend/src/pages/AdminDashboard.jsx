import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Briefcase, 
  CheckCircle, 
  BarChart3, 
  ShieldCheck, 
  XCircle, 
  ChevronRight,
  TrendingUp,
  LayoutDashboard
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API_BASE_URL from '../api';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [stats, setStats] = useState(null);
  const [moderationServices, setModerationServices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const statsRes = await fetch(`${API_BASE_URL}/api/admin/stats`, {
        headers: { 'Authorization': `Bearer ${user.token}` }
      });
      const statsData = await statsRes.json();
      setStats(statsData);

      const servicesRes = await fetch(`${API_BASE_URL}/api/admin/services`, {
        headers: { 'Authorization': `Bearer ${user.token}` }
      });
      const servicesData = await servicesRes.json();
      setModerationServices(servicesData);
    } catch (error) {
      console.error('Error fetching admin data:', error);
    }
    setIsLoading(false);
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/services/${id}/status`, {
        method: 'PATCH',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        fetchData();
      }
    } catch (error) {
      console.error('Error updating service status:', error);
    }
  };

  const StatCard = ({ title, value, icon: Icon, color }) => (
    <div className="bg-[#1a1a24] rounded-2xl border border-white/5 p-6 relative overflow-hidden group hover:border-white/10 transition-all">
      <div className={`absolute top-0 right-0 w-24 h-24 bg-${color}-500/10 blur-3xl rounded-full -translate-y-8 translate-x-8 group-hover:scale-125 transition-transform`}></div>
      <div className="flex items-center gap-4 relative z-10">
        <div className={`p-4 rounded-xl bg-${color}-500/20 text-${color}-400`}>
          <Icon size={24} />
        </div>
        <div>
          <h3 className="text-gray-500 text-xs font-bold uppercase tracking-widest">{title}</h3>
          <p className="text-3xl font-black text-white mt-1">{value}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0f0f15] text-white">
      {/* Header */}
      <header className="px-8 py-6 border-b border-white/5 flex justify-between items-center bg-[#0f0f15]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="bg-purple-600 p-2 rounded-lg">
              <ShieldCheck className="text-white" size={24} />
            </div>
            <span className="text-2xl font-black tracking-tighter text-white">Admin Hub</span>
          </div>
          <button
            onClick={() => navigate('/')}
            className="text-sm font-bold text-gray-400 hover:text-white transition-colors ml-4"
          >
            ← Home
          </button>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm font-black text-white">{user?.name}</p>
            <p className="text-[10px] font-bold text-purple-400 uppercase tracking-widest">Master Admin</p>
          </div>
          <button
            onClick={() => { logout(); navigate('/login'); }}
            className="px-4 py-2 bg-white/5 hover:bg-red-500/10 hover:text-red-400 border border-white/10 rounded-xl text-xs font-bold transition-all"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-8 py-10">
        {/* Navigation Tabs */}
        <div className="flex gap-4 mb-10 pb-2 border-b border-white/5">
          {['Dashboard', 'Service Moderation'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all ${
                activeTab === tab 
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30' 
                  : 'text-gray-500 hover:text-white hover:bg-white/5'
              }`}
            >
              {tab === 'Dashboard' ? <BarChart3 size={18} /> : <FileText size={18} />}
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'Dashboard' && (
          <div className="space-y-10">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard title="Total Users" value={stats?.totalUsers || 0} icon={Users} color="blue" />
              <StatCard title="Service Providers" value={stats?.serviceProviders || 0} icon={Briefcase} color="purple" />
              <StatCard title="Total Services" value={stats?.totalServices || 0} icon={TrendingUp} color="green" />
              <StatCard title="Completed Bookings" value={stats?.completedBookings || 0} icon={CheckCircle} color="yellow" />
            </div>

            {/* Bottom Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Top Categories */}
              <div className="bg-[#1a1a24] rounded-3xl border border-white/5 p-8">
                <h3 className="text-xl font-black text-white mb-8 flex items-center gap-3">
                  <LayoutDashboard className="text-purple-500" />
                  Top Categories
                </h3>
                <div className="space-y-4">
                  {stats?.topCategories?.map((cat, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-[#111118] border border-white/5 rounded-2xl hover:border-purple-500/30 transition-colors">
                      <span className="font-bold text-gray-200">{cat.name}</span>
                      <span className="text-xs font-black text-gray-500 uppercase tracking-widest">{cat.count} listings</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Moderation Preview */}
              <div className="bg-[#1a1a24] rounded-3xl border border-white/5 p-8">
                <h3 className="text-xl font-black text-white mb-8 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="text-yellow-500" />
                    Pending Moderation
                  </div>
                  <button onClick={() => setActiveTab('Service Moderation')} className="text-xs text-purple-400 hover:text-purple-300 transition-colors">View All →</button>
                </h3>
                <div className="space-y-4">
                  {moderationServices.filter(s => s.status === 'Pending').slice(0, 4).map((s, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-[#111118] border border-white/5 rounded-2xl">
                      <div>
                        <p className="font-bold text-white">{s.name}</p>
                        <p className="text-[10px] text-gray-500 font-bold uppercase">{s.provider?.name}</p>
                      </div>
                      <span className="px-2 py-1 bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 rounded-md text-[9px] font-black uppercase">Pending</span>
                    </div>
                  ))}
                  {moderationServices.filter(s => s.status === 'Pending').length === 0 && (
                    <p className="text-center py-10 text-gray-500 font-medium">No pending moderation requests</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Service Moderation' && (
          <div className="bg-[#1a1a24] rounded-3xl border border-white/5 overflow-hidden">
            <div className="px-8 py-6 border-b border-white/5 bg-white/2">
              <h3 className="text-xl font-black text-white">Full Moderation Queue</h3>
              <p className="text-gray-500 text-xs mt-1 font-medium">Review, approve, or reject platform services</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-[#111118] text-left">
                    <th className="px-8 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">Service & Provider</th>
                    <th className="px-8 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">Category</th>
                    <th className="px-8 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">Price</th>
                    <th className="px-8 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">Current Status</th>
                    <th className="px-8 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest text-right">Moderation Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {moderationServices.map((service) => (
                    <tr key={service._id} className="hover:bg-white/2 transition-colors">
                      <td className="px-8 py-5">
                        <p className="font-black text-white">{service.name}</p>
                        <p className="text-xs text-gray-500 font-medium">{service.provider?.name} • {service.provider?.email}</p>
                      </td>
                      <td className="px-8 py-5">
                        <span className="text-xs font-bold text-gray-300 bg-white/5 px-3 py-1 rounded-full">{service.category}</span>
                      </td>
                      <td className="px-8 py-5">
                        <span className="text-sm font-black text-white">₹{service.price}</span>
                      </td>
                      <td className="px-8 py-5">
                        <span className={`px-2 py-1 text-[10px] font-black uppercase rounded-lg border ${
                          service.status === 'Approved' ? 'text-green-400 border-green-400/20 bg-green-400/10' :
                          service.status === 'Pending' ? 'text-yellow-400 border-yellow-400/20 bg-yellow-400/10' :
                          'text-red-400 border-red-400/20 bg-red-400/10'
                        }`}>
                          {service.status}
                        </span>
                      </td>
                      <td className="px-8 py-5">
                        <div className="flex items-center justify-end gap-3">
                          {service.status !== 'Approved' && (
                            <button
                              onClick={() => handleUpdateStatus(service._id, 'Approved')}
                              className="p-2 bg-green-500/10 text-green-400 hover:bg-green-500 hover:text-white rounded-lg transition-all"
                              title="Approve Service"
                            >
                              <CheckCircle size={18} />
                            </button>
                          )}
                          {service.status !== 'Rejected' && (
                            <button
                              onClick={() => handleUpdateStatus(service._id, 'Rejected')}
                              className="p-2 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white rounded-lg transition-all"
                              title="Reject Service"
                            >
                              <XCircle size={18} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {moderationServices.length === 0 && (
                <div className="py-20 text-center">
                  <LayoutDashboard size={48} className="mx-auto text-gray-800 mb-4" />
                  <p className="text-gray-500 font-bold tracking-widest uppercase text-xs">No services to display</p>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

// Placeholder components to fix missing imports in the code block
const FileText = ({ size }) => <Users size={size} />; 

export default AdminDashboard;
