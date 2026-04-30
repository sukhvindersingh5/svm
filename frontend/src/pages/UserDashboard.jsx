import React, { useState, useEffect } from 'react';
import { Search, MapPin, SlidersHorizontal, Star, Tag, X, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API_BASE_URL from '../api';

const CATEGORIES = ['All Categories', 'Plumbing', 'Electrical', 'House Cleaning', 'Tutoring', 'Appliance Repair', 'Gardening'];
const SORT_OPTIONS = [
  { label: 'Sort By', value: '' },
  { label: 'Rating: High to Low', value: 'rating_desc' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' }
];
const TRACKING_REFRESH_MS = 5000;

const StarRow = ({ rating, count }) => {
  if (!rating) return <span className="text-xs text-gray-500">No reviews yet</span>;
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex">
        {[1, 2, 3, 4, 5].map(s => (
          <Star key={s} size={13} className={s <= Math.round(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'} />
        ))}
      </div>
      <span className="text-xs text-gray-400">{rating} ({count} {count === 1 ? 'review' : 'reviews'})</span>
    </div>
  );
};

const buildMapEmbedUrl = (latitude, longitude) => {
  const latOffset = 0.02;
  const lngOffset = 0.02;
  const bbox = [
    longitude - lngOffset,
    latitude - latOffset,
    longitude + lngOffset,
    latitude + latOffset
  ].join('%2C');

  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${latitude}%2C${longitude}`;
};

const ServiceImage = ({ src, alt, className, emptyLabel = 'No image' }) => (
  src ? (
    <img src={src} alt={alt} className={className} />
  ) : (
    <div className={`${className} bg-[#111118] border border-dashed border-white/10 flex items-center justify-center text-xs font-medium text-gray-500`}>
      {emptyLabel}
    </div>
  )
);

const UserDashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [services, setServices] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [sortBy, setSortBy] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [myBookings, setMyBookings] = useState([]);
  const [activeUserTab, setActiveUserTab] = useState('Explore');

  // Booking modal state
  const [bookingModal, setBookingModal] = useState(null);
  const [customerName, setCustomerName] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Review modal state
  const [reviewModal, setReviewModal] = useState(null); // holds the booking being reviewed
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewHover, setReviewHover] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  useEffect(() => {
    fetchServices();
    const savedName = localStorage.getItem('srm_customer_name');
    if (savedName) {
      fetchMyBookings(savedName);
    } else if (user?.name) {
      fetchMyBookings(user.name);
    }
  }, []);

  useEffect(() => {
    const savedName = localStorage.getItem('srm_customer_name');
    const customerLookupName = savedName || user?.name;
    if (!customerLookupName) return undefined;

    fetchMyBookings(customerLookupName);

    const intervalId = window.setInterval(() => {
      fetchMyBookings(customerLookupName);
    }, TRACKING_REFRESH_MS);

    return () => window.clearInterval(intervalId);
  }, [user?.name]);

  async function fetchServices() {
    setIsLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/services`);
      const data = await res.json();
      if (res.ok) setServices(data);
    } catch (err) {
      console.error('Error fetching services:', err);
    }
    setIsLoading(false);
  }

  async function fetchMyBookings(name) {
    try {
      const res = await fetch(`${API_BASE_URL}/api/bookings/customer?name=${encodeURIComponent(name)}`);
      const data = await res.json();
      if (res.ok) setMyBookings(data);
    } catch (err) {
      console.error('Error fetching my bookings:', err);
    }
  }

  const filteredServices = services
    .filter(s => {
      const q = searchQuery.toLowerCase();
      const matchSearch = !q || s.name?.toLowerCase().includes(q) || s.description?.toLowerCase().includes(q);
      const matchLocation = !locationQuery || s.location?.toLowerCase().includes(locationQuery.toLowerCase());
      const matchCategory = selectedCategory === 'All Categories' || s.category === selectedCategory;
      return matchSearch && matchLocation && matchCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'rating_desc') return (b.avgRating || 0) - (a.avgRating || 0);
      if (sortBy === 'price_asc') return (a.price || 0) - (b.price || 0);
      if (sortBy === 'price_desc') return (b.price || 0) - (a.price || 0);
      return 0;
    });

  const openBooking = (service) => {
    setBookingModal(service);
    setCustomerName('');
    setCustomerAddress('');
    setBookingDate('');
    setBookingSuccess(false);
  };

  const closeBooking = () => {
    setBookingModal(null);
    setBookingSuccess(false);
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          serviceId: bookingModal._id,
          customerName,
          customerAddress,
          bookingDate
        })
      });
      if (res.ok) {
        // Save name to localStorage so we can look up their bookings later
        localStorage.setItem('srm_customer_name', customerName);
        await fetchMyBookings(customerName);
        setBookingSuccess(true);
      } else {
        const err = await res.json();
        alert('Booking failed: ' + (err.message || 'Unknown error'));
      }
    } catch (err) {
      alert('Network error. Make sure the backend is running.');
    }
    setIsSubmitting(false);
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!reviewRating) { alert('Please select a star rating.'); return; }
    setIsSubmittingReview(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/bookings/${reviewModal._id}/review`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating: reviewRating, review: `"${reviewText}"` })
      });
      if (res.ok) {
        const updated = await res.json();
        setMyBookings(prev => prev.map(b => b._id === updated._id ? updated : b));
        setReviewModal(null);
        setReviewRating(0);
        setReviewText('');
      } else {
        const err = await res.json();
        alert('Failed to submit review: ' + (err.message || 'Unknown error'));
      }
    } catch (err) {
      alert('Network error submitting review.');
    }
    setIsSubmittingReview(false);
  };

  return (
    <div className="min-h-screen bg-[#0f0f15] text-white">
      {/* Header */}
      <div className="px-8 py-6 border-b border-white/5 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors"
          >
            <span className="text-lg leading-none">←</span> Home
          </button>
          <h1 className="text-xl font-bold tracking-tight">SRM</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-400">
            Welcome, <span className="text-purple-400 font-semibold">{user?.name || 'Customer'}</span>
          </div>
          <button
            onClick={() => { logout(); navigate('/login'); }}
            className="text-xs text-gray-500 hover:text-red-400 transition-colors border border-white/10 px-3 py-1.5 rounded-lg"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Tab Navigation */}
        <div className="flex gap-8 border-b border-white/5 mb-10">
          {['Explore', 'My Bookings'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveUserTab(tab)}
              className={`pb-4 text-sm font-medium transition-colors relative ${
                activeUserTab === tab
                  ? 'text-purple-400 border-b-2 border-purple-400'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              {tab}
              {tab === 'My Bookings' && myBookings.filter(b => b.status === 'Confirmed').length > 0 && (
                <span className="ml-2 inline-flex items-center justify-center w-5 h-5 text-xs font-bold bg-blue-500 text-white rounded-full">
                  {myBookings.filter(b => b.status === 'Confirmed').length}
                </span>
              )}
            </button>
          ))}
        </div>

        {activeUserTab === 'Explore' && (
          <>
        {/* Hero Text */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-extrabold text-white mb-3">Explore Services</h2>
          <p className="text-gray-400 text-base">Find the best professionals for your needs, right in your area.</p>
        </div>

        {/* Search & Filters Bar */}
        <div className="bg-[#1a1a24] border border-white/5 rounded-2xl px-6 py-4 mb-10 flex flex-wrap gap-4 items-center">
          {/* Search */}
          <div className="flex items-center gap-2 bg-black border border-white/5 rounded-lg px-4 py-2.5 flex-1 min-w-[180px]">
            <Search size={16} className="text-gray-500 shrink-0" />
            <input
              type="text"
              placeholder="Service (e.g., plumbing)"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="bg-transparent text-sm text-white placeholder-gray-500 outline-none w-full"
            />
          </div>

          {/* Location */}
          <div className="flex items-center gap-2 bg-black border border-white/5 rounded-lg px-4 py-2.5 flex-1 min-w-[160px]">
            <MapPin size={16} className="text-gray-500 shrink-0" />
            <input
              type="text"
              placeholder="Location"
              value={locationQuery}
              onChange={e => setLocationQuery(e.target.value)}
              className="bg-transparent text-sm text-white placeholder-gray-500 outline-none w-full"
            />
          </div>

          {/* Category */}
          <select
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
            className="bg-black border border-white/5 rounded-lg px-4 py-2.5 text-sm text-white outline-none flex-1 min-w-[160px] appearance-none"
          >
            {CATEGORIES.map(c => <option key={c} className="bg-black text-white">{c}</option>)}
          </select>

          {/* Sort */}
          <div className="flex items-center gap-2 bg-black border border-white/5 rounded-lg px-4 py-2.5 flex-1 min-w-[180px]">
            <SlidersHorizontal size={16} className="text-gray-500 shrink-0" />
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="bg-transparent text-sm text-white outline-none w-full appearance-none"
            >
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value} className="bg-black text-white">{o.label}</option>)}
            </select>
          </div>
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="text-center text-gray-500 py-20">Loading services...</div>
        ) : filteredServices.length === 0 ? (
          <div className="text-center text-gray-500 py-20">No services match your search.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map(service => (
              <div
                key={service._id}
                className="bg-[#1a1a24] border border-white/5 rounded-2xl overflow-hidden hover:border-purple-500/30 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300 group flex flex-col"
              >
                {/* Image */}
                <div className="relative h-44 overflow-hidden">
                  <ServiceImage
                    src={service.imageUrl}
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    emptyLabel="No image"
                  />
                  {/* Availability badge */}
                  <span className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-semibold ${
                    service.availability === 'Available'
                      ? 'bg-green-500/90 text-white'
                      : service.availability === 'Busy'
                      ? 'bg-orange-500/90 text-white'
                      : 'bg-gray-600/90 text-gray-200'
                  }`}>
                    {service.availability || 'Available'}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-5 flex flex-col flex-1">
                  {/* Title + Price */}
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-white font-bold text-base leading-tight pr-2">{service.name}</h3>
                    <span className="text-purple-400 font-bold text-base whitespace-nowrap">₹{service.price?.toLocaleString('en-IN')}</span>
                  </div>

                  {/* Stars */}
                  <div className="mb-3">
                    <StarRow rating={service.avgRating} count={service.reviewCount} />
                  </div>

                  {/* Category & Location */}
                  <div className="flex flex-wrap gap-3 mb-3 text-xs text-gray-400">
                    <span className="flex items-center gap-1"><Tag size={12} />{service.category}</span>
                    <span className="flex items-center gap-1"><MapPin size={12} />{service.location}</span>
                  </div>

                  {/* Description */}
                  {service.description && (
                    <p className="text-xs text-gray-500 mb-4 leading-relaxed line-clamp-3">{service.description}</p>
                  )}

                  {/* Footer */}
                  <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-4">
                    <span className="text-xs text-gray-500">
                      Provider <span className="text-gray-300 font-medium">{service.provider?.name || 'Service Provider'}</span>
                    </span>
                    <button
                      onClick={() => openBooking(service)}
                      className="px-5 py-2 bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-xs font-semibold rounded-lg transition-all shadow-md shadow-purple-500/20"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        </>
        )}

        {/* My Bookings Tab */}
        {activeUserTab === 'My Bookings' && (
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">My Bookings</h2>
            <p className="text-gray-400 text-sm mb-8">Here is a list of all your scheduled appointments and past services.</p>

            {myBookings.length === 0 ? (
              <div className="bg-[#1a1a24] border border-white/5 rounded-2xl p-12 text-center">
                <p className="text-gray-500 text-sm">You haven't made any bookings yet.</p>
                <button
                  onClick={() => setActiveUserTab('Explore')}
                  className="mt-4 px-6 py-2.5 bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-sm font-semibold rounded-lg transition-all"
                >
                  Browse Services
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {myBookings.map(booking => (
                  <div key={booking._id} className="bg-[#1a1a24] border border-white/5 rounded-2xl p-6 relative hover:border-white/10 transition-colors">
                    {/* Status pill */}
                    <span className={`absolute top-5 right-5 px-3 py-1 text-xs font-semibold rounded-full border ${
                      booking.status === 'Completed' ? 'text-green-400 bg-green-400/10 border-green-400/20'
                      : booking.status === 'Confirmed' ? 'text-blue-400 bg-blue-400/10 border-blue-400/20'
                      : booking.status === 'Pending' ? 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20'
                      : 'text-red-400 bg-red-400/10 border-red-400/20'
                    }`}>
                      {booking.status}
                    </span>

                    <h3 className="text-white font-bold text-base mb-2 pr-24">{booking.serviceName}</h3>
                    <p className="text-xs text-gray-400 mb-0.5">
                      <span className="text-gray-500 font-medium">Date &amp; Time: </span>{booking.date}
                    </p>
                    {booking.customerAddress && (
                      <p className="text-xs text-gray-400 mb-0.5">
                        <span className="text-gray-500 font-medium">Your Address: </span>{booking.customerAddress}
                      </p>
                    )}
                    {booking.servicePrice > 0 && (
                      <p className="text-xs text-gray-400 mb-3">
                        <span className="text-gray-500 font-medium">Price: </span>₹{booking.servicePrice.toLocaleString('en-IN')}
                      </p>
                    )}

                    {/* Status banners */}
                    {booking.status === 'Confirmed' && (
                      <>
                        <div className="mt-3 flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-lg px-4 py-2">
                          <CheckCircle size={14} className="text-blue-400 shrink-0" />
                          <p className="text-xs text-blue-300 font-medium">Your booking has been confirmed by the service provider!</p>
                        </div>

                        <div className="mt-4 rounded-xl border border-white/5 bg-[#111118] p-4">
                          <div className="flex items-center justify-between gap-4 mb-3">
                            <div>
                              <p className="text-sm font-semibold text-white">Track Technician</p>
                              <p className="text-xs text-gray-400">
                                {booking.technicianLocation?.isSharing && booking.technicianLocation?.latitude && booking.technicianLocation?.longitude
                                  ? 'Live location is available below.'
                                  : 'Waiting for the technician to start live tracking.'}
                              </p>
                            </div>
                            {booking.technicianLocation?.updatedAt && (
                              <span className="text-[11px] text-gray-500">
                                Updated {new Date(booking.technicianLocation.updatedAt).toLocaleTimeString('en-IN')}
                              </span>
                            )}
                          </div>

                          {booking.technicianLocation?.isSharing && booking.technicianLocation?.latitude && booking.technicianLocation?.longitude ? (
                            <>
                              <div className="overflow-hidden rounded-xl border border-white/5">
                                <iframe
                                  title={`Technician location for ${booking.serviceName}`}
                                  src={buildMapEmbedUrl(booking.technicianLocation.latitude, booking.technicianLocation.longitude)}
                                  className="h-64 w-full border-0"
                                  loading="lazy"
                                />
                              </div>
                              <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-gray-400">
                                <span>
                                  Technician: {booking.technicianLocation.latitude.toFixed(5)}, {booking.technicianLocation.longitude.toFixed(5)}
                                </span>
                                <a
                                  href={`https://www.google.com/maps?q=${booking.technicianLocation.latitude},${booking.technicianLocation.longitude}`}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="text-purple-400 hover:text-purple-300 font-medium"
                                >
                                  Open in Maps
                                </a>
                              </div>
                            </>
                          ) : (
                            <div className="rounded-lg border border-dashed border-white/10 px-4 py-6 text-center text-xs text-gray-500">
                              The technician has not shared their live location yet.
                            </div>
                          )}
                        </div>
                      </>
                    )}
                    {booking.status === 'Cancelled' && (
                      <div className="mt-3 flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-2">
                        <p className="text-xs text-red-300 font-medium">This booking was cancelled by the provider.</p>
                      </div>
                    )}

                    {/* Completed: show review or Rate & Review button */}
                    {booking.status === 'Completed' && (
                      <div className="mt-3">
                        {booking.rating ? (
                          // Review already submitted
                          <div className="border-t border-white/5 pt-3">
                            <p className="text-xs font-semibold text-gray-400 mb-1">Your Review:</p>
                            <div className="flex gap-0.5 mb-1">
                              {[1,2,3,4,5].map(s => (
                                <Star key={s} size={14} className={s <= booking.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'} />
                              ))}
                            </div>
                            {booking.review && (
                              <div className="border-l-2 border-purple-500/40 pl-3 mt-1">
                                <p className="text-xs text-gray-400 italic">{booking.review}</p>
                              </div>
                            )}
                          </div>
                        ) : (
                          // No review yet — show button
                          <button
                            onClick={() => {
                              setReviewModal(booking);
                              setReviewRating(0);
                              setReviewHover(0);
                              setReviewText('');
                            }}
                            className="mt-2 px-5 py-2 bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-xs font-semibold rounded-lg transition-all shadow-md shadow-purple-500/20"
                          >
                            Rate &amp; Review
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>      {/* Booking Modal */}
      {bookingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-[#1a1a24] rounded-2xl border border-white/10 w-full max-w-md shadow-2xl relative overflow-hidden max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              {bookingSuccess ? (
                /* Success State */
                <div className="text-center py-6">
                  <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={36} className="text-green-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Booking Submitted!</h3>
                  <p className="text-gray-400 text-sm mb-1">
                    Your booking for <span className="text-white font-medium">{bookingModal.name}</span> was submitted.
                  </p>
                  <p className="text-gray-500 text-xs mb-6">The service provider has been notified and will confirm shortly.</p>
                  <button
                    onClick={closeBooking}
                    className="w-full py-3 bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-semibold rounded-lg transition-all"
                  >
                    Done
                  </button>
                </div>
              ) : (
                /* Booking Form */
                <>
                  <div className="flex justify-between items-center mb-5">
                    <div>
                      <h3 className="text-lg font-bold text-white">Book Service</h3>
                      <p className="text-xs text-gray-400 mt-0.5">{bookingModal.name}</p>
                    </div>
                    <button onClick={closeBooking} className="text-gray-400 hover:text-white">
                      <X size={20} />
                    </button>
                  </div>

                  {/* Service mini preview */}
                  <div className="flex items-center gap-3 bg-[#111118] rounded-xl p-3 mb-5 border border-white/5">
                    <ServiceImage
                      src={bookingModal.imageUrl}
                      alt={bookingModal.name}
                      className="w-16 h-12 rounded-lg object-cover"
                      emptyLabel="No image"
                    />
                    <div>
                      <p className="text-sm font-semibold text-white">{bookingModal.name}</p>
                      <p className="text-xs text-purple-400 font-bold">₹{bookingModal.price?.toLocaleString('en-IN')}</p>
                      <p className="text-xs text-gray-500">{bookingModal.category} · {bookingModal.location}</p>
                    </div>
                  </div>

                  <form onSubmit={handleBookingSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-1.5">Your Name</label>
                      <input
                        type="text"
                        placeholder="Enter your full name"
                        value={customerName}
                        onChange={e => setCustomerName(e.target.value)}
                        required
                        className="w-full bg-[#111118] border border-white/5 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-1.5">
                        Your Address <span className="text-purple-400">(where technician should come)</span>
                      </label>
                      <input
                        type="text"
                        placeholder="House no., street, city, state"
                        value={customerAddress}
                        onChange={e => setCustomerAddress(e.target.value)}
                        required
                        className="w-full bg-[#111118] border border-white/5 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-1.5">Preferred Date &amp; Time</label>
                      <input
                        type="datetime-local"
                        value={bookingDate}
                        onChange={e => setBookingDate(e.target.value)}
                        required
                        className="w-full bg-[#111118] border border-white/5 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors [color-scheme:dark]"
                      />
                    </div>

                    <div className="flex gap-3 pt-2">
                      <button
                        type="button"
                        onClick={closeBooking}
                        className="flex-1 py-3 bg-[#111118] hover:bg-white/5 border border-white/5 text-gray-300 font-semibold rounded-lg text-sm transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex-1 py-3 bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-semibold rounded-lg text-sm shadow-lg shadow-purple-500/25 transition-all disabled:opacity-60"
                      >
                        {isSubmitting ? 'Booking...' : 'Confirm Booking'}
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Review Modal */}
      {reviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-[#1a1a24] rounded-2xl border border-white/10 w-full max-w-sm shadow-2xl">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-white">Rate Your Experience</h3>
                <button onClick={() => setReviewModal(null)} className="text-gray-400 hover:text-white"><X size={20} /></button>
              </div>
              <p className="text-sm text-gray-400 mb-6">
                How was your service for{' '}
                <span className="text-purple-400 font-semibold">{reviewModal.serviceName}</span>?
              </p>

              <form onSubmit={handleSubmitReview} className="space-y-5">
                {/* Stars */}
                <div className="flex justify-center gap-2 mb-2">
                  {[1,2,3,4,5].map(s => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setReviewRating(s)}
                      onMouseEnter={() => setReviewHover(s)}
                      onMouseLeave={() => setReviewHover(0)}
                      className="focus:outline-none"
                    >
                      <Star
                        size={36}
                        className={s <= (reviewHover || reviewRating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}
                      />
                    </button>
                  ))}
                </div>

                {/* Review Text */}
                <div>
                  <textarea
                    placeholder="Share your experience..."
                    value={reviewText}
                    onChange={e => setReviewText(e.target.value)}
                    rows={3}
                    className="w-full bg-[#111118] border border-white/10 focus:border-purple-500 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition-colors resize-none"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setReviewModal(null)}
                    className="flex-1 py-2.5 bg-[#111118] hover:bg-white/5 border border-white/5 text-gray-300 font-semibold rounded-lg text-sm transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmittingReview}
                    className="flex-1 py-2.5 bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-semibold rounded-lg text-sm shadow-lg shadow-purple-500/25 transition-all disabled:opacity-60"
                  >
                    {isSubmittingReview ? 'Submitting...' : 'Submit Review'}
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

export default UserDashboard;
