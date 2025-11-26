import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import ResultCard from './components/ResultCard';
import { SearchIcon } from './components/Icons';
import { analyzeProduct } from './services/geminiService';
import { SearchState } from './types';

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [lastSearched, setLastSearched] = useState('');
  const [searchState, setSearchState] = useState<SearchState>({
    status: 'idle',
    data: null,
    errorMessage: null,
  });

  const handleSearch = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;

    setSearchState({ status: 'loading', data: null, errorMessage: null });
    setLastSearched(searchTerm);

    try {
      const result = await analyzeProduct(searchTerm);
      setSearchState({ status: 'success', data: result, errorMessage: null });
    } catch (error) {
      setSearchState({
        status: 'error',
        data: null,
        errorMessage: "Failed to analyze product. Please try again later.",
      });
    }
  }, [searchTerm]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
      <Header />

      <main className="flex-grow flex flex-col items-center px-4 pt-16 pb-12">
        {/* Hero Section */}
        <div className="text-center mb-10 max-w-xl">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Should you buy it?
          </h2>
          <p className="text-lg text-gray-600">
            Enter a product name below. We'll analyze millions of data points to give you a clear Trust Score.
          </p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="w-full max-w-2xl relative mb-12 group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-500 transition-colors">
            <SearchIcon />
          </div>
          <input
            type="text"
            className="w-full pl-12 pr-4 py-4 rounded-full border border-gray-200 shadow-sm focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none text-lg transition-all duration-300 placeholder-gray-400"
            placeholder="e.g., iPhone 15, Sony WH-1000XM5, Dyson Airwrap..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            disabled={searchState.status === 'loading'}
          />
          <button
            type="submit"
            disabled={searchState.status === 'loading' || !searchTerm.trim()}
            className="absolute right-2 top-2 bottom-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white font-medium rounded-full px-6 transition-colors duration-200"
          >
            {searchState.status === 'loading' ? 'Analyzing...' : 'Search'}
          </button>
        </form>

        {/* Loading State */}
        {searchState.status === 'loading' && (
          <div className="flex flex-col items-center justify-center py-12 animate-pulse">
            <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
            <p className="text-gray-500 font-medium">Analyzing reviews & sentiment...</p>
          </div>
        )}

        {/* Results */}
        {searchState.status === 'success' && searchState.data && (
          <ResultCard data={searchState.data} productName={lastSearched} />
        )}

        {/* Error State */}
        {searchState.status === 'error' && (
          <div className="w-full max-w-md bg-red-50 border border-red-200 rounded-lg p-4 text-center text-red-700">
            <p className="font-semibold">Oops!</p>
            <p>{searchState.errorMessage}</p>
          </div>
        )}
      </main>

      <footer className="py-6 text-center text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} TrustCart. Powered by Gemini.
      </footer>
    </div>
  );
};

export default App;