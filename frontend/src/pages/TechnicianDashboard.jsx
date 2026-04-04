import React, { useState, useEffect, useRef } from 'react';
import { List, Edit, Trash2, X, Image as ImageIcon, Upload, Calendar, Clock, Star } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const MIN_LOCATION_UPDATE_MS = 4000;

const TechnicianDashboard = () => {
  const { user, logout } = useAuth();
  const token = user?.token || '';
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('My Services');
  const [services, setServices] = useState([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [currentEditService, setCurrentEditService] = useState(null);

  // Add Service State
  const [newService, setNewService] = useState({
    name: '',
    description: '',
    category: '',
    price: '',
    location: '',
    availability: 'Available',
    imageUrl: ''
  });

  // Schedule State
  const defaultSchedule = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(day => ({
    day, isAvailable: false, startTime: '09:00', endTime: '17:00'
  }));
  const [schedule, setSchedule] = useState(defaultSchedule);

  // Customer Bookings State
  const [bookings, setBookings] = useState([]);
  const [locationSharingBookingId, setLocationSharingBookingId] = useState(null);
  const [locationStatus, setLocationStatus] = useState('');
  const lastLocationPushRef = useRef(0);

  const sanitizePriceInput = (value) => {
    if (value === '') return '';
    const numericValue = Number(value);
    if (Number.isNaN(numericValue)) return '';
    return Math.max(0, numericValue);
  };

  // Fetch data when tabs switch
  useEffect(() => {
    if (activeTab === 'My Services') {
      fetchServices();
    } else if (activeTab === 'My Schedule') {
      fetchSchedule();
    } else if (activeTab === 'Customer Bookings') {
      fetchBookings();
    }
  }, [activeTab]);

  async function fetchServices() {
    try {
      const response = await fetch('http://localhost:5000/api/services/me', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok) {
        setServices(data);
      } else {
        console.error('Failed to fetch services:', data);
      }
    } catch (error) {
      console.error('Error fetching services:', error);
    }
  }

  async function fetchSchedule() {
    try {
      const response = await fetch('http://localhost:5000/api/schedule/me', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok && data.days) {
        setSchedule(data.days);
      }
    } catch (error) {
      console.error('Error fetching schedule:', error);
    }
  }

  async function fetchBookings() {
    try {
      const response = await fetch('http://localhost:5000/api/bookings/me', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok) {
        setBookings(data);
      } else {
        console.error('Failed to fetch bookings:', data);
      }
    } catch (error) {
      console.error('Error fetching bookings:', error);
    }
  }

  useEffect(() => {
    if (!locationSharingBookingId || !token) return undefined;

    if (!navigator.geolocation) {
      setLocationStatus('Geolocation is not supported in this browser.');
      setLocationSharingBookingId(null);
      return undefined;
    }

    const pushLocation = async (position) => {
      const now = Date.now();
      if (now - lastLocationPushRef.current < MIN_LOCATION_UPDATE_MS) return;
      lastLocationPushRef.current = now;

      try {
        const response = await fetch(`http://localhost:5000/api/bookings/${locationSharingBookingId}/location`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            isSharing: true
          })
        });

        const data = await response.json();

        if (!response.ok) {
          setLocationStatus(data.message || 'Failed to share live location.');
          setLocationSharingBookingId(null);
          return;
        }

        setBookings(prev => prev.map(b => b._id === data._id ? data : b));
        setLocationStatus('Continuous live location sharing is active.');
      } catch (error) {
        console.error('Error sharing live location:', error);
        setLocationStatus('Network error while sharing live location.');
      }
    };

    const watchId = navigator.geolocation.watchPosition(
      pushLocation,
      (error) => {
        setLocationStatus(error.message || 'Location permission is required to share tracking.');
        setLocationSharingBookingId(null);
      },
      {
        enableHighAccuracy: true,
        maximumAge: 3000,
        timeout: 10000
      }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, [locationSharingBookingId, token]);

  const startLocationSharing = (bookingId) => {
    lastLocationPushRef.current = 0;
    setLocationStatus('Starting continuous location tracking...');
    setLocationSharingBookingId(bookingId);
  };

  const stopLocationSharing = async (bookingId) => {
    try {
      const response = await fetch(`http://localhost:5000/api/bookings/${bookingId}/location`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ isSharing: false })
      });

      const data = await response.json();

      if (response.ok) {
        setBookings(prev => prev.map(b => b._id === data._id ? data : b));
        setLocationStatus('Live location sharing stopped.');
        setLocationSharingBookingId(current => current === bookingId ? null : current);
      } else {
        setLocationStatus(data.message || 'Failed to stop live location sharing.');
      }
    } catch (error) {
      console.error('Error stopping live location:', error);
      setLocationStatus('Network error while stopping live location sharing.');
    }
  };

  const handleBookingStatusUpdate = async (bookingId, newStatus) => {
    try {
      const response = await fetch(`http://localhost:5000/api/bookings/${bookingId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ status: newStatus })
      });
      if (response.ok) {
        const updated = await response.json();
        setBookings(prev => prev.map(b => b._id === updated._id ? updated : b));
      } else {
        alert('Failed to update booking status.');
      }
    } catch (error) {
      console.error('Error updating booking:', error);
      alert('Network error.');
    }
  };

  const handleEditClick = (service) => {
    setCurrentEditService(service);
    setIsEditModalOpen(true);
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`http://localhost:5000/api/services/${currentEditService._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(currentEditService)
      });
      if (response.ok) {
        const updatedService = await response.json();
        setServices(services.map(s => s._id === updatedService._id ? updatedService : s));
        setIsEditModalOpen(false);
      } else {
        console.error('Failed to update service');
      }
    } catch (error) {
      console.error('Error updating service:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this service?")) {
      try {
        const response = await fetch(`http://localhost:5000/api/services/${id}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
          setServices(services.filter(s => s._id !== id));
        }
      } catch (error) {
        console.error('Error deleting service', error);
      }
    }
  };

  const handleImageUpload = (e, isEdit = false) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (isEdit) {
          setCurrentEditService({ ...currentEditService, imageUrl: reader.result });
        } else {
          setNewService({ ...newService, imageUrl: reader.result });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddServiceSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...newService, price: Number(newService.price) };

      const response = await fetch('http://localhost:5000/api/services', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(payload)
      });
      
      if (response.ok) {
        setNewService({
          name: '', description: '', category: '', price: '', location: '', availability: 'Available', imageUrl: ''
        });
        // Fetch fresh services list BEFORE switching tabs so the list is ready
        await fetchServices();
        alert('Service Added Successfully!');
        setActiveTab('My Services');
      } else {
        const errData = await response.json();
        alert('Failed to add service: ' + (errData.message || errData.error || 'Unknown error'));
        console.error('Failed to add service:', errData);
      }
    } catch (error) {
      alert('Network error: Could not connect to the server. Make sure the backend is running on port 5000.');
      console.error('Error adding service:', error);
    }
  };

  const handleScheduleChange = (index, field, value) => {
    const newSchedule = [...schedule];
    newSchedule[index][field] = value;
    setSchedule(newSchedule);
  };

  const handleSaveSchedule = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/schedule/me', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ days: schedule })
      });
      if (response.ok) {
        alert('Schedule saved successfully!');
      }
    } catch (error) {
      console.error('Error saving schedule', error);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0f15] text-white font-sans">
      {/* Top Header / Nav substitute */}
      <div className="px-8 py-6 border-b border-white/5 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors"
          >
            <span className="text-lg leading-none">←</span> Home
          </button>
          <h1 className="text-xl font-bold tracking-tight">ProManage Dashboard</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-400">
            Welcome, <span className="text-purple-400 font-semibold">{user?.name || 'Service Provider'}</span>
          </div>
          <button
            onClick={() => { logout(); navigate('/login'); }}
            className="text-xs text-gray-500 hover:text-red-400 transition-colors border border-white/10 px-3 py-1.5 rounded-lg"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-[#1a1a24] rounded-xl border border-white/5 p-6 flex flex-col justify-center">
            <div className="flex items-center gap-4">
              <div className="bg-purple-600 p-4 rounded-full text-white shadow-lg shadow-purple-500/20 flex items-center justify-center">
                <List size={24} />
              </div>
              <div>
                <h3 className="text-gray-400 text-xs font-semibold tracking-wider uppercase mb-1">Total Services</h3>
                <p className="text-2xl font-bold text-white">{services.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-[#1a1a24] rounded-xl border border-white/5 p-6 flex flex-col justify-center">
            <div className="flex items-center gap-4">
              <div className="bg-orange-500 p-4 rounded-full text-white shadow-lg shadow-orange-500/20 flex items-center justify-center">
                <List size={24} />
              </div>
              <div>
                <h3 className="text-gray-400 text-xs font-semibold tracking-wider uppercase mb-1">Pending Bookings</h3>
                <p className="text-2xl font-bold text-white">
                  {bookings.filter(b => b.status === 'Pending').length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-[#1a1a24] rounded-xl border border-white/5 p-6 flex flex-col justify-center">
            <div className="flex items-center gap-4">
              <div className="bg-green-500 p-4 rounded-full text-white shadow-lg shadow-green-500/20 flex items-center justify-center">
                <List size={24} />
              </div>
              <div>
                <h3 className="text-gray-400 text-xs font-semibold tracking-wider uppercase mb-1">Completed Earnings</h3>
                <p className="text-2xl font-bold text-white">
                  ₹{bookings
                    .filter(b => b.status === 'Completed')
                    .reduce((sum, b) => sum + (b.servicePrice || 0), 0)
                    .toLocaleString('en-IN')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-8 border-b border-white/5 mb-8">
          {['My Services', 'Add Service', 'My Schedule', 'Customer Bookings'].map(tab => {
            const isPendingTab = tab === 'Customer Bookings';
            const pendingCount = bookings.filter(b => b.status === 'Pending').length;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-sm font-medium transition-colors relative ${
                  activeTab === tab 
                    ? 'text-purple-400 border-b-2 border-purple-400' 
                    : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                {tab}
                {isPendingTab && pendingCount > 0 && (
                  <span className="ml-2 inline-flex items-center justify-center w-5 h-5 text-xs font-bold bg-orange-500 text-white rounded-full">
                    {pendingCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Content: My Services */}
        {activeTab === 'My Services' && (
          <div className="bg-[#1a1a24] rounded-xl border border-white/5 overflow-hidden p-6">
            <h2 className="text-lg font-bold text-white mb-6">Your Service Listings</h2>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-gray-400">
                <thead className="text-xs text-gray-400 border-b border-white/5 uppercase tracking-wider">
                  <tr>
                    <th scope="col" className="px-4 py-4 font-medium">Service</th>
                    <th scope="col" className="px-4 py-4 font-medium">Category</th>
                    <th scope="col" className="px-4 py-4 font-medium">Price</th>
                    <th scope="col" className="px-4 py-4 font-medium">Approval Status</th>
                    <th scope="col" className="px-4 py-4 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {services.map((service) => (
                    <tr key={service._id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          {service.imageUrl ? (
                            <img src={service.imageUrl} alt={service.name} className="w-10 h-10 rounded-md object-cover border border-white/5" />
                          ) : (
                            <div className="w-10 h-10 rounded-md border border-dashed border-white/10 bg-[#111118] flex items-center justify-center text-[10px] text-gray-500">
                              No Image
                            </div>
                          )}
                          <div>
                            <span className="font-semibold text-gray-200 block">{service.name}</span>
                            {service.description && (
                              <span className="text-xs text-gray-500 line-clamp-1">{service.description.substring(0, 30)}...</span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4">{service.category}</td>
                      <td className="px-4 py-4 tracking-wide font-medium text-gray-200">
                        ₹{service.price ? service.price.toFixed(2) : '0.00'}
                      </td>
                      <td className="px-4 py-4">
                        <span className={`px-2 py-1 text-xs rounded border ${
                          service.status === 'Approved' ? 'text-green-400 border-green-400/20 bg-green-400/10' :
                          service.status === 'Pending' ? 'text-yellow-400 border-yellow-400/20 bg-yellow-400/10' :
                          'text-red-400 border-red-400/20 bg-red-400/10'
                        }`}>
                          {service.status || 'Pending'}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <button onClick={() => handleEditClick(service)} className="text-gray-400 hover:text-white transition-colors">
                            <Edit size={16} />
                          </button>
                          <button onClick={() => handleDelete(service._id)} className="text-gray-400 hover:text-red-400 transition-colors">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {services.length === 0 && (
                    <tr>
                      <td colSpan="5" className="px-4 py-8 text-center text-gray-500">
                        No services found. Add a new service to get started.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab Content: Add Service */}
        {activeTab === 'Add Service' && (
          <div className="max-w-4xl">
            <div className="bg-[#1a1a24] rounded-xl border border-white/5 overflow-hidden p-8">
              <form onSubmit={handleAddServiceSubmit} className="space-y-6">
                
                <div>
                  <label className="block mb-2 text-xs font-semibold text-gray-400">Service Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g., Expert Plumbing Repair"
                    value={newService.name}
                    onChange={(e) => setNewService({...newService, name: e.target.value})}
                    className="w-full bg-[#111118] border border-white/5 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block mb-2 text-xs font-semibold text-gray-400">Description</label>
                  <textarea 
                    placeholder="Describe the service you offer..."
                    rows="4"
                    value={newService.description}
                    onChange={(e) => setNewService({...newService, description: e.target.value})}
                    className="w-full bg-[#111118] border border-white/5 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors resize-none"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block mb-2 text-xs font-semibold text-gray-400">Category</label>
                    <select 
                      value={newService.category}
                      onChange={(e) => setNewService({...newService, category: e.target.value})}
                      className="w-full bg-[#111118] border border-white/5 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors appearance-none"
                      required
                    >
                      <option value="" disabled>Select Category *</option>
                      <option value="Plumbing">Plumbing</option>
                      <option value="Electrical">Electrical</option>
                      <option value="House Cleaning">House Cleaning</option>
                      <option value="Tutoring">Tutoring</option>
                      <option value="Appliance Repair">Appliance Repair</option>
                      <option value="Gardening">Gardening</option>
                    </select>
                  </div>
                  <div>
                    <label className="block mb-2 text-xs font-semibold text-gray-400">Price (₹)</label>
                      <input 
                        type="number" 
                        placeholder="e.g., 500"
                        value={newService.price}
                        onChange={(e) => setNewService({...newService, price: sanitizePriceInput(e.target.value)})}
                        min="0"
                        step="1"
                        inputMode="numeric"
                        onWheel={(e) => e.currentTarget.blur()}
                        className="w-full bg-[#111118] border border-white/5 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
                        required
                      />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block mb-2 text-xs font-semibold text-gray-400">Location</label>
                    <input 
                      type="text" 
                      placeholder="e.g., Bhubaneswar"
                      value={newService.location}
                      onChange={(e) => setNewService({...newService, location: e.target.value})}
                      className="w-full bg-[#111118] border border-white/5 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label className="block mb-2 text-xs font-semibold text-gray-400">Availability</label>
                    <select 
                      value={newService.availability}
                      onChange={(e) => setNewService({...newService, availability: e.target.value})}
                      className="w-full bg-[#111118] border border-white/5 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors appearance-none"
                    >
                      <option value="Available">Available</option>
                      <option value="Unavailable">Unavailable</option>
                      <option value="Busy">Busy</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block mb-2 text-xs font-semibold text-gray-400">Service Image</label>
                  <label className="relative flex flex-col items-center justify-center w-full h-40 border-2 border-purple-500/30 border-dashed rounded-lg cursor-pointer bg-[#111118] hover:bg-purple-500/5 transition-colors overflow-hidden">
                    {newService.imageUrl ? (
                      <img src={newService.imageUrl} alt="preview" className="w-full h-full object-cover opacity-80" />
                    ) : (
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <Upload className="w-8 h-8 mb-3 text-purple-400" />
                        <p className="text-sm text-gray-400">Click to upload an image</p>
                      </div>
                    )}
                    <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                  </label>
                </div>

                <button 
                  type="submit"
                  className="w-full py-3.5 bg-[#7c3aed] text-white text-sm font-semibold rounded-lg hover:bg-[#6d28d9] shadow-lg shadow-purple-500/25 transition-all outline-none"
                >
                  + Add Service
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Tab Content: My Schedule */}
        {activeTab === 'My Schedule' && (
          <div className="max-w-4xl">
            <div className="bg-[#1a1a24] rounded-xl border border-white/5 overflow-hidden p-8">
              <div className="flex items-center gap-3 mb-4">
                <Calendar className="text-gray-300" size={24} />
                <h2 className="text-xl font-bold text-white">My Weekly Schedule</h2>
              </div>
              <p className="text-sm text-gray-400 mb-8">
                Set your available hours for each day. Customers will only be able to book slots within these times.
              </p>

              <div className="space-y-4">
                {schedule.map((dayItem, index) => (
                  <div key={dayItem.day} className="flex items-center p-4 border border-white/5 bg-[#111118] rounded-lg">
                    <div className="w-40 flex items-center gap-4">
                      <span className="text-sm font-semibold text-gray-200">{dayItem.day}</span>
                    </div>
                    
                    <div className="flex-1 flex gap-8 items-center pl-4 border-l border-white/5">
                      <label className="flex items-center cursor-pointer">
                        <div className="relative">
                          <input 
                            type="checkbox" 
                            className="sr-only" 
                            checked={dayItem.isAvailable}
                            onChange={(e) => handleScheduleChange(index, 'isAvailable', e.target.checked)} 
                          />
                          <div className={`block w-6 h-6 rounded ${dayItem.isAvailable ? 'bg-[#7c3aed]' : 'bg-gray-700'}`}></div>
                          {dayItem.isAvailable && (
                            <svg className="absolute w-4 h-4 text-white top-1 left-1 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                            </svg>
                          )}
                        </div>
                      </label>

                      <div className={`flex items-center gap-4 ${!dayItem.isAvailable && 'opacity-30 pointer-events-none'}`}>
                        <div className="flex gap-2 items-center bg-[#1a1a24] border border-white/5 px-3 py-2 rounded-lg">
                          <input 
                            type="time" 
                            value={dayItem.startTime}
                            onChange={(e) => handleScheduleChange(index, 'startTime', e.target.value)}
                            className="bg-transparent text-sm text-white focus:outline-none [color-scheme:dark]" 
                          />
                          <Clock size={14} className="text-gray-500" />
                        </div>
                        <span className="text-sm text-gray-500">to</span>
                        <div className="flex gap-2 items-center bg-[#1a1a24] border border-white/5 px-3 py-2 rounded-lg">
                          <input 
                            type="time" 
                            value={dayItem.endTime}
                            onChange={(e) => handleScheduleChange(index, 'endTime', e.target.value)}
                            className="bg-transparent text-sm text-white focus:outline-none [color-scheme:dark]" 
                          />
                          <Clock size={14} className="text-gray-500" />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-white/5 flex justify-end">
                <button 
                  onClick={handleSaveSchedule}
                  className="px-8 py-3 bg-[#7c3aed] text-white text-sm font-semibold rounded-lg hover:bg-[#6d28d9] shadow-lg shadow-purple-500/25 transition-all outline-none"
                >
                  Save Schedule
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab Content: Customer Bookings */}
        {activeTab === 'Customer Bookings' && (
          <div>
            <div className="bg-[#1a1a24] rounded-xl border border-white/5 p-8">
              <h2 className="text-lg font-bold text-white mb-4">Customer Bookings</h2>

              {/* Pending alert banner */}
              {bookings.filter(b => b.status === 'Pending').length > 0 && (
                <div className="flex items-center gap-3 bg-orange-500/10 border border-orange-500/20 rounded-lg px-4 py-3 mb-6">
                  <Calendar size={16} className="text-orange-400 shrink-0" />
                  <p className="text-sm text-orange-300 font-medium">
                    You have {bookings.filter(b => b.status === 'Pending').length} pending booking(s) awaiting your action!
                  </p>
                </div>
              )}

              {locationStatus && (
                <div className="flex items-center gap-3 bg-blue-500/10 border border-blue-500/20 rounded-lg px-4 py-3 mb-6">
                  <p className="text-sm text-blue-200 font-medium">{locationStatus}</p>
                </div>
              )}

              {bookings.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-gray-500 text-sm">No customer bookings yet.</div>
                </div>
              ) : (
                <div className="space-y-4">
                  {bookings.map((booking) => (
                    <div key={booking._id} className="bg-[#111118] border border-white/5 rounded-xl p-6 relative hover:border-white/10 transition-colors">
                      {/* Status pill — top right */}
                      <span className={`absolute top-5 right-5 px-3 py-1 text-xs font-semibold rounded-full border ${
                        booking.status === 'Completed'
                          ? 'text-green-400 bg-green-400/10 border-green-400/20'
                          : booking.status === 'Confirmed'
                          ? 'text-blue-400 bg-blue-400/10 border-blue-400/20'
                          : booking.status === 'Pending'
                          ? 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20'
                          : 'text-red-400 bg-red-400/10 border-red-400/20'
                      }`}>
                        {booking.status}
                      </span>

                      {/* Service Name */}
                      <h3 className="text-white font-bold text-base mb-1 pr-24">{booking.serviceName}</h3>

                      {/* Customer & Date Info */}
                      <p className="text-xs text-gray-400 mb-0.5">
                        <span className="text-gray-500">Customer: </span>
                        {booking.customerName}
                      </p>
                      <p className={`text-xs text-gray-400 ${booking.customerAddress ? 'mb-0.5' : 'mb-4'}`}>
                        <span className="text-gray-500">Date: </span>
                        {booking.date}
                      </p>
                      {booking.customerAddress && (
                        <p className="text-xs text-gray-400 mb-4">
                          <span className="text-gray-500">📍 Address: </span>
                          <span className="text-purple-300">{booking.customerAddress}</span>
                        </p>
                      )}

                      {booking.status === 'Confirmed' && (
                        <div className="mb-4 rounded-lg border border-white/5 bg-[#1a1a24] p-4">
                          <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Live Tracking</p>
                          <p className="mt-2 text-xs text-gray-400">
                            Share your current location so the customer can track your arrival on the map.
                          </p>
                          <div className="mt-3 flex flex-wrap gap-3">
                            <button
                              onClick={() => startLocationSharing(booking._id)}
                              className="px-4 py-2 bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-xs font-semibold rounded-lg transition-colors shadow-sm shadow-purple-500/20"
                            >
                              {locationSharingBookingId === booking._id || booking.technicianLocation?.isSharing ? 'Refresh Live Location' : 'Start Live Tracking'}
                            </button>
                            <button
                              onClick={() => stopLocationSharing(booking._id)}
                              className="px-4 py-2 bg-[#111118] hover:bg-white/10 border border-white/10 text-gray-200 text-xs font-semibold rounded-lg transition-colors"
                            >
                              Stop Tracking
                            </button>
                          </div>
                          {booking.technicianLocation?.updatedAt && (
                            <p className="mt-3 text-[11px] text-gray-500">
                              Last shared: {new Date(booking.technicianLocation.updatedAt).toLocaleString('en-IN')}
                            </p>
                          )}
                        </div>
                      )}

                      {/* Star Rating + Review */}
                      {booking.rating && (
                        <div className="mt-2 mb-4">
                          <div className="flex gap-0.5 mb-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                size={16}
                                className={star <= booking.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}
                              />
                            ))}
                          </div>
                          {booking.review && (
                            <p className="text-xs text-gray-400 italic mt-1">{booking.review}</p>
                          )}
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex gap-3 justify-end mt-2">
                        {booking.status === 'Pending' && (
                          <>
                            <button
                              onClick={() => handleBookingStatusUpdate(booking._id, 'Confirmed')}
                              className="px-4 py-2 bg-green-600 hover:bg-green-500 text-white text-xs font-semibold rounded-lg transition-colors shadow-sm shadow-green-500/20"
                            >
                              Confirm
                            </button>
                            <button
                              onClick={() => handleBookingStatusUpdate(booking._id, 'Cancelled')}
                              className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white text-xs font-semibold rounded-lg transition-colors shadow-sm shadow-red-500/20"
                            >
                              Cancel
                            </button>
                          </>
                        )}
                        {booking.status === 'Confirmed' && (
                          <button
                            onClick={() => handleBookingStatusUpdate(booking._id, 'Completed')}
                            className="px-4 py-2 bg-[#1a1a24] hover:bg-white/10 border border-white/10 text-gray-200 text-xs font-semibold rounded-lg transition-colors"
                          >
                            Mark as Completed
                          </button>
                        )}
                        {booking.status === 'Completed' && booking.servicePrice > 0 && (
                          <span className="text-xs text-green-400 font-semibold self-center">
                            ₹{booking.servicePrice.toLocaleString('en-IN')} earned
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

      </div>

      {/* Edit Modal Overlay */}
      {isEditModalOpen && currentEditService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-[#1a1a24] rounded-2xl border border-white/10 w-full max-w-md overflow-hidden shadow-2xl relative max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-white">Edit Service</h2>
                <button onClick={() => setIsEditModalOpen(false)} className="text-gray-400 hover:text-white">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleEditSubmit} className="space-y-4 text-sm text-gray-300">
                <div>
                  <label className="block mb-2 text-xs font-medium text-gray-400">Service Name</label>
                  <input 
                    type="text" 
                    value={currentEditService.name || ''}
                    onChange={(e) => setCurrentEditService({...currentEditService, name: e.target.value})}
                    className="w-full bg-[#111118] border border-white/5 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-purple-500 transition-colors"
                    required
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-2 text-xs font-medium text-gray-400">Category</label>
                    <select 
                      value={currentEditService.category || ''}
                      onChange={(e) => setCurrentEditService({...currentEditService, category: e.target.value})}
                      className="w-full bg-[#111118] border border-white/5 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-purple-500 transition-colors appearance-none"
                    >
                      <option value="Plumbing">Plumbing</option>
                      <option value="Electrical">Electrical</option>
                      <option value="House Cleaning">House Cleaning</option>
                      <option value="Tutoring">Tutoring</option>
                      <option value="Appliance Repair">Appliance Repair</option>
                      <option value="Gardening">Gardening</option>
                    </select>
                  </div>
                  <div>
                    <label className="block mb-2 text-xs font-medium text-gray-400">Price (₹)</label>
                    <input 
                      type="number" 
                      value={currentEditService.price || ''}
                      onChange={(e) => setCurrentEditService({...currentEditService, price: sanitizePriceInput(e.target.value)})}
                      min="0"
                      step="1"
                      inputMode="numeric"
                      onWheel={(e) => e.currentTarget.blur()}
                      className="w-full bg-[#111118] border border-white/5 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-purple-500 transition-colors"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-2 text-xs font-medium text-gray-400">Availability</label>
                    <select 
                      value={currentEditService.availability || 'Available'}
                      onChange={(e) => setCurrentEditService({...currentEditService, availability: e.target.value})}
                      className="w-full bg-[#111118] border border-white/5 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-purple-500 transition-colors appearance-none"
                    >
                      <option value="Available">Available</option>
                      <option value="Unavailable">Unavailable</option>
                      <option value="Busy">Busy</option>
                    </select>
                  </div>
                  <div>
                    <label className="block mb-2 text-xs font-medium text-gray-400">Location</label>
                    <input 
                      type="text" 
                      value={currentEditService.location || ''}
                      onChange={(e) => setCurrentEditService({...currentEditService, location: e.target.value})}
                      className="w-full bg-[#111118] border border-white/5 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-purple-500 transition-colors"
                      required
                    />
                  </div>
                </div>

                <div className="mt-4 border border-white/5 rounded-lg overflow-hidden relative h-32 bg-[#111118]">
                   {currentEditService.imageUrl ? (
                     <img src={currentEditService.imageUrl} alt="preview" className="w-full h-full object-cover opacity-80" />
                   ) : (
                     <div className="flex items-center justify-center w-full h-full text-xs text-gray-500">No Image</div>
                   )}
                   <label className="absolute inset-0 flex flex-col items-center justify-center opacity-0 hover:opacity-100 bg-black/70 transition-opacity cursor-pointer text-white text-xs gap-1 font-semibold">
                      <ImageIcon size={20} />
                      <span className="mt-1 block">Change Image</span>
                      <input type="file" className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, true)} />
                   </label>
                </div>

                <div className="flex gap-4 pt-4">
                  <button 
                    type="button" 
                    onClick={() => setIsEditModalOpen(false)}
                    className="flex-1 py-3 bg-[#111118] hover:bg-[#1a1a24] border border-white/5 text-gray-300 font-semibold rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 py-3 bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-semibold rounded-lg shadow-lg shadow-purple-500/20 transition-all"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TechnicianDashboard;
