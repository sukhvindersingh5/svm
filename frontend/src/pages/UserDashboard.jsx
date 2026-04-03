import React, { useState } from 'react';
import { PlusCircle, Search, ClipboardList } from 'lucide-react';

const UserDashboard = () => {
  // Dummy data for basic UI
  const myRequests = [
    { id: 201, service: 'Washing Machine repair', date: '2023-11-15', status: 'Completed', technician: 'Mike Jones' },
    { id: 202, service: 'AC Gas Filling', date: '2023-12-01', status: 'Pending', technician: 'Unassigned' }
  ];

  const [showForm, setShowForm] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">User Dashboard</h1>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary-700 transition"
        >
          <PlusCircle size={20} /> Raise Request
        </button>
      </div>
      
      {showForm && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-4">New Service Request</h3>
          <form className="space-y-4 max-w-xl">
            <div>
              <label className="block text-sm font-medium text-gray-700">Service Type</label>
              <select className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 border p-2">
                <option>AC Repair</option>
                <option>Washing Machine</option>
                <option>Refrigerator</option>
                <option>Plumbing</option>
                <option>Electrical</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Description</label>
              <textarea rows="3" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 border p-2" placeholder="Describe the issue..."></textarea>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Address</label>
              <input type="text" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 border p-2" placeholder="Your full address" />
            </div>
            <div className="flex justify-end gap-3 mt-4">
              <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                Cancel
              </button>
              <button type="button" onClick={() => { alert('Request submitted successfully!'); setShowForm(false); }} className="px-4 py-2 text-sm font-medium text-white bg-primary-600 border border-transparent rounded-md hover:bg-primary-700">
                Submit Request
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-lg font-medium text-gray-900 flex items-center gap-2">
            <ClipboardList size={20} className="text-gray-500" /> My Requests
          </h3>
        </div>
        <div className="p-6">
          <div className="grid gap-4 md:grid-cols-2">
            {myRequests.map((req) => (
              <div key={req.id} className="border border-gray-200 rounded-lg p-5 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="font-semibold text-gray-900">{req.service}</h4>
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${req.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                    {req.status}
                  </span>
                </div>
                <div className="text-sm text-gray-600 mb-2">
                  <span className="font-medium">Date:</span> {req.date}
                </div>
                <div className="text-sm text-gray-600">
                  <span className="font-medium">Technician:</span> {req.technician}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
