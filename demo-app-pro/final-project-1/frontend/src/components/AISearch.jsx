import React, { useState } from "react";
import { Search, Sparkles } from "lucide-react";

export default function AISearch({ onSearch }) {
  const [query, setQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    
    // Simulate AI processing delay
    setTimeout(() => {
      onSearch(query);
      setIsSearching(false);
    }, 1000);
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <form onSubmit={handleSearch} className="relative">
        <div className="flex items-center bg-white rounded-full shadow-lg border-2 border-green-500 overflow-hidden">
          <div className="pl-6 pr-4">
            <Sparkles className="w-6 h-6 text-green-500" />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Describe your health concern or symptoms... (e.g., 'feeling weak and tired')"
            className="flex-1 py-4 px-2 outline-none text-gray-700"
            disabled={isSearching}
          />
          <button
            type="submit"
            disabled={isSearching || !query.trim()}
            className="px-6 py-4 bg-green-500 text-white hover:bg-green-600 transition disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            {isSearching ? (
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Analyzing...</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Search className="w-5 h-5" />
                <span>Search</span>
              </div>
            )}
          </button>
        </div>
      </form>
      
      <div className="mt-4 text-center">
        <p className="text-sm text-gray-600">
          🤖 AI-Powered nutrition recommendations based on your symptoms
        </p>
      </div>
    </div>
  );
}