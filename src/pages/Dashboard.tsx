import React, { useEffect, useState } from 'react';
import { useAuthStore } from '../store/authStore';
import api from '../utils/api';
import { Asset } from '../types';
import { Package, CheckCircle, Clock, AlertTriangle } from 'lucide-react';

const Dashboard: React.FC = () => {
  const user = useAuthStore((state) => state.user);
  const [stats, setStats] = useState({
    total: 0,
    available: 0,
    checkedOut: 0,
    maintenance: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const { data } = await api.get('/assets');
      const assets = data as Asset[];
      
      setStats({
        total: assets.length,
        available: assets.filter(a => a.status === 'available').length,
        checkedOut: assets.filter(a => a.status === 'checked-out').length,
        maintenance: assets.filter(a => a.status === 'in-maintenance').length
      });
    } catch (error) {
      console.error('Failed to fetch stats', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    { name: 'Total Assets', value: stats.total, icon: Package, color: 'bg-blue-500' },
    { name: 'Available', value: stats.available, icon: CheckCircle, color: 'bg-green-500' },
    { name: 'Checked Out', value: stats.checkedOut, icon: Clock, color: 'bg-yellow-500' },
    { name: 'Maintenance', value: stats.maintenance, icon: AlertTriangle, color: 'bg-red-500' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
      
      <div className="mt-4 bg-white shadow rounded-lg p-6 mb-8">
        <h2 className="text-lg font-medium text-gray-900">Welcome back, {user?.fullName}!</h2>
        <p className="mt-1 text-gray-600">
          You are logged in as <span className="font-semibold capitalize">{user?.role}</span>.
        </p>
      </div>

      {loading ? (
        <div className="text-gray-500">Loading statistics...</div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {statCards.map((item) => (
            <div key={item.name} className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className={`rounded-md p-3 ${item.color}`}>
                      <item.icon className="h-6 w-6 text-white" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">{item.name}</dt>
                      <dd>
                        <div className="text-lg font-medium text-gray-900">{item.value}</div>
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-8">
        <h3 className="text-lg leading-6 font-medium text-gray-900">Quick Actions</h3>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
           {/* Add quick action cards here if needed */}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
