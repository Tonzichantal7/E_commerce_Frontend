import React from 'react';

const SimpleHome = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center mb-8">Welcome to BigEcommerce</h1>
        <p className="text-center text-gray-600">
          The application is loading. If you see this message, the basic React setup is working.
        </p>
        <div className="mt-8 text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <p className="mt-2 text-sm text-gray-500">Loading components...</p>
        </div>
      </div>
    </div>
  );
};

export default SimpleHome;