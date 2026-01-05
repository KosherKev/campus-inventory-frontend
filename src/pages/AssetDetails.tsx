import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { Asset } from '../types';
import { useAuthStore } from '../store/authStore';
import { Calendar, CheckCircle, ArrowLeft } from 'lucide-react';
import clsx from 'clsx';

const AssetDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [asset, setAsset] = useState<Asset | null>(null);
  const [loading, setLoading] = useState(true);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [returnDate, setReturnDate] = useState('');
  const [purpose, setPurpose] = useState('');
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  const [error, setError] = useState('');

  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    fetchAsset();
  }, [id]);

  const fetchAsset = async () => {
    try {
      const { data } = await api.get(`/assets/${id}`);
      setAsset(data);
    } catch (error) {
      console.error('Failed to fetch asset', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutLoading(true);
    setError('');

    try {
      await api.post(`/assets/${id}/checkout`, {
        expectedReturnDate: returnDate,
        purpose
      });
      alert('Asset checked out successfully!');
      fetchAsset(); // Refresh data
      setShowCheckoutForm(false);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to checkout asset');
    } finally {
      setCheckoutLoading(false);
    }
  };

  if (loading) return <div className="p-4">Loading...</div>;
  if (!asset) return <div className="p-4">Asset not found</div>;

  return (
    <div className="max-w-3xl mx-auto">
      <button onClick={() => navigate('/assets')} className="mb-4 flex items-center text-gray-600 hover:text-gray-900">
        <ArrowLeft className="h-4 w-4 mr-1" /> Back to Assets
      </button>

      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6 flex justify-between items-center">
          <div>
            <h3 className="text-lg leading-6 font-medium text-gray-900">{asset.name}</h3>
            <p className="mt-1 max-w-2xl text-sm text-gray-500">{asset.assetTag}</p>
          </div>
          <span className={clsx(
            "inline-flex rounded-full px-3 py-1 text-sm font-semibold leading-5",
            asset.status === 'available' ? "bg-green-100 text-green-800" :
            asset.status === 'checked-out' ? "bg-yellow-100 text-yellow-800" :
            "bg-red-100 text-red-800"
          )}>
            {asset.status}
          </span>
        </div>
        
        <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
          <dl className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2">
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-gray-500">Category</dt>
              <dd className="mt-1 text-sm text-gray-900 capitalize">{asset.category}</dd>
            </div>
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-gray-500">Department</dt>
              <dd className="mt-1 text-sm text-gray-900">
                {typeof asset.department === 'object' ? asset.department.name : 'Unknown'}
              </dd>
            </div>
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-gray-500">Model</dt>
              <dd className="mt-1 text-sm text-gray-900">{asset.model || '-'}</dd>
            </div>
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-gray-500">Serial Number</dt>
              <dd className="mt-1 text-sm text-gray-900">{asset.serialNumber || '-'}</dd>
            </div>
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-gray-500">Condition</dt>
              <dd className="mt-1 text-sm text-gray-900 capitalize">{asset.condition}</dd>
            </div>
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-gray-500">Location</dt>
              <dd className="mt-1 text-sm text-gray-900">{asset.location || '-'}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-sm font-medium text-gray-500">Description</dt>
              <dd className="mt-1 text-sm text-gray-900">{asset.description || '-'}</dd>
            </div>

            {asset.currentCheckout && (
              <div className="sm:col-span-2 bg-yellow-50 p-4 rounded-md">
                <h4 className="text-sm font-medium text-yellow-800 mb-2">Current Checkout Details</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <dt className="text-xs text-yellow-600">Checked out by</dt>
                    <dd className="text-sm text-yellow-900">
                      {typeof asset.currentCheckout.user === 'object' 
                        ? asset.currentCheckout.user.fullName 
                        : 'Unknown User'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-yellow-600">Expected Return</dt>
                    <dd className="text-sm text-yellow-900">
                      {asset.currentCheckout.expectedReturnDate 
                        ? new Date(asset.currentCheckout.expectedReturnDate).toLocaleDateString() 
                        : '-'}
                    </dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-xs text-yellow-600">Purpose</dt>
                    <dd className="text-sm text-yellow-900">{asset.currentCheckout.purpose || '-'}</dd>
                  </div>
                </div>
              </div>
            )}
          </dl>
        </div>
        
        {asset.status === 'available' && (
          <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
            {!showCheckoutForm ? (
              <button
                onClick={() => setShowCheckoutForm(true)}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                <CheckCircle className="mr-2 h-4 w-4" /> Check Out This Asset
              </button>
            ) : (
              <form onSubmit={handleCheckout} className="space-y-4 max-w-lg">
                <h4 className="text-lg font-medium text-gray-900">Checkout Request</h4>
                
                {error && <p className="text-red-600 text-sm">{error}</p>}
                
                <div>
                  <label className="block text-sm font-medium text-gray-700">Expected Return Date</label>
                  <input
                    type="date"
                    required
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm h-10 border px-3"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700">Purpose</label>
                  <textarea
                    required
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    rows={2}
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm border px-3 py-2"
                    placeholder="e.g., For biology project"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setShowCheckoutForm(false)}
                    className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={checkoutLoading}
                    className="px-3 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
                  >
                    {checkoutLoading ? 'Processing...' : 'Confirm Checkout'}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AssetDetails;
