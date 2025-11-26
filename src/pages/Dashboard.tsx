import React from 'react';
import { useQuery } from '@tanstack/react-query';

export default function Dashboard() {
  const { data: overview } = useQuery({
    queryKey: ['overview'],
    queryFn: async () => {
      const res = await fetch('http://localhost:8108/api/v1/dashboard/overview');
      return res.json();
    },
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-sm font-medium text-gray-500">Total Services</div>
          <div className="mt-2 text-3xl font-semibold text-gray-900">
            {overview?.totalServices || 0}
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-sm font-medium text-gray-500">Healthy Services</div>
          <div className="mt-2 text-3xl font-semibold text-green-600">
            {overview?.healthyServices || 0}
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-sm font-medium text-gray-500">Active Alerts</div>
          <div className="mt-2 text-3xl font-semibold text-red-600">
            {overview?.activeAlerts || 0}
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-sm font-medium text-gray-500">Log Volume (24h)</div>
          <div className="mt-2 text-3xl font-semibold text-blue-600">
            {(overview?.logVolume || 0).toLocaleString()}
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">System Status</h2>
        <p className="text-gray-600">Real-time monitoring dashboard</p>
      </div>
    </div>
  );
}

