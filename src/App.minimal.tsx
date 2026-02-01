import React from 'react';

function MinimalApp() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-blue-600 mb-4">BigEcommerce</h1>
        <p className="text-gray-600">Application is working!</p>
        <div className="mt-4">
          <div className="w-4 h-4 bg-blue-600 rounded-full mx-auto animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}

export default MinimalApp;