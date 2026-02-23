'use client';

import { useEffect, useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { DataDesign } from '@/types';
import { RefreshCw, Save, AlertCircle } from 'lucide-react';

const ERDDiagram = dynamic(() => import('@/components/ERDDiagram'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-screen">
      <div className="text-gray-500">Loading diagram...</div>
    </div>
  ),
});

export default function Home() {
  const [data, setData] = useState<DataDesign | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasChanges, setHasChanges] = useState(false);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('/api/data');
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      const json = await response.json();
      setData(json);
      setHasChanges(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleDataChange = useCallback((newData: DataDesign) => {
    setData(newData);
    setHasChanges(true);
  }, []);

  const handleSave = async () => {
    if (!data) return;

    try {
      setSaving(true);
      setError(null);
      const response = await fetch('/api/data', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to save data');
      }

      setHasChanges(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="flex items-center gap-2 text-gray-600">
          <RefreshCw className="animate-spin" size={20} />
          <span>Loading data...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="bg-white p-6 rounded-lg shadow-lg max-w-md">
          <div className="flex items-center gap-2 text-red-600 mb-4">
            <AlertCircle size={24} />
            <h2 className="font-semibold">Error</h2>
          </div>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={fetchData}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="text-gray-600">No data available</div>
      </div>
    );
  }

  return (
    <main className="h-screen relative">
      <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
        {hasChanges && (
          <span className="text-sm text-orange-500 bg-orange-50 px-2 py-1 rounded">
            Unsaved changes
          </span>
        )}
        <button
          onClick={handleSave}
          disabled={saving || !hasChanges}
          className={`flex items-center gap-1 px-4 py-2 rounded-lg shadow text-sm font-medium ${
            hasChanges
              ? 'bg-green-500 text-white hover:bg-green-600'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {saving ? (
            <>
              <RefreshCw className="animate-spin" size={14} />
              Saving...
            </>
          ) : (
            <>
              <Save size={14} />
              Save Changes
            </>
          )}
        </button>
        <button
          onClick={fetchData}
          disabled={loading}
          className="flex items-center gap-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg shadow hover:bg-gray-200 text-sm font-medium"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          Reload
        </button>
      </div>

      <ERDDiagram data={data} onDataChange={handleDataChange} />
    </main>
  );
}
