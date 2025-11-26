import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="w-full py-6 flex flex-col items-center justify-center bg-white border-b border-gray-100 shadow-sm sticky top-0 z-10">
      <div className="flex items-center gap-2">
        <div className="bg-blue-600 text-white p-1.5 rounded-lg">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">TrustCart</h1>
      </div>
      <p className="text-sm text-gray-500 mt-1">AI-Powered Sentiment Analysis</p>
    </header>
  );
};

export default Header;