import React from 'react';
import Sidebar from '../components/Sidebar';

const Reports = () => {
  return (
    <div className="flex min-h-screen bg-slate-900">
      <Sidebar />
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-white mb-4">Reports</h1>
        <p className="text-gray-400">Analytics and reports coming soon...</p>
      </div>
    </div>
  );
};

export default Reports;
