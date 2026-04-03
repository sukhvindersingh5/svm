import React from 'react';
import { Clock, Wrench as Tool, CheckSquare } from 'lucide-react';

const TechnicianDashboard = () => {
  // Dummy data for basic UI
  const assignedTasks = [
    { id: 101, address: '123 Main St, Apt 4B', service: 'Fridge repair', status: 'In Progress' },
    { id: 102, address: '456 Oak Avenue', service: 'Microwave fixing', status: 'Assigned' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Technician Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
              <Tool size={24} />
            </div>
            <div>
              <h3 className="text-gray-500 text-sm font-medium">New Assignments</h3>
              <p className="text-2xl font-bold text-gray-900">2</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-4">
            <div className="bg-green-100 p-3 rounded-lg text-green-600">
              <CheckSquare size={24} />
            </div>
            <div>
              <h3 className="text-gray-500 text-sm font-medium">Completed Today</h3>
              <p className="text-2xl font-bold text-gray-900">3</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100">
          <h3 className="text-lg font-medium text-gray-900">My Assigned Tasks</h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {assignedTasks.map((task) => (
              <div key={task.id} className="border border-gray-100 rounded-lg p-5 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">{task.service}</h4>
                    <div className="mt-1 flex items-center text-sm text-gray-500">
                      <Clock size={16} className="mr-1" /> Task #{task.id}
                    </div>
                    <p className="mt-2 text-sm text-gray-600">Address: {task.address}</p>
                  </div>
                  <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${task.status === 'In Progress' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'}`}>
                    {task.status}
                  </span>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100 flex gap-3">
                  <button className="bg-primary-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary-700 transition">
                    Update Status
                  </button>
                  <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-50 transition">
                    Mark as Complete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechnicianDashboard;
