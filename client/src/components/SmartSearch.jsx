import React, { useState } from 'react';
import { Search, Sparkles } from 'lucide-react';

const SmartSearch = ({ onSearch }) => {
    const [query, setQuery] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        parseQuery(query);
    };

    const parseQuery = (text) => {
        const lowerText = text.toLowerCase();
        let sortBy = null; // 'price_asc', 'price_desc', null
        let filterVerified = false;
        let searchQuery = text;

        // Detect sorting keywords
        if (lowerText.includes('cheap') || lowerText.includes('budget') || lowerText.includes('affordable')) {
            sortBy = 'price_asc';
            // Remove keywords for cleaner text search if desired, but keeping them might be fine too.
            // For this demo, we'll keep the full text as the search query or strip them.
            // Let's strip them to show "smart" parsing.
            searchQuery = searchQuery.replace(/cheap|budget|affordable/gi, '');
        } else if (lowerText.includes('expensive') || lowerText.includes('premium') || lowerText.includes('luxury')) {
            sortBy = 'price_desc';
            searchQuery = searchQuery.replace(/expensive|premium|luxury/gi, '');
        }

        // Detect verification
        if (lowerText.includes('verified')) {
            filterVerified = true;
            searchQuery = searchQuery.replace(/verified/gi, '');
        }

        // Detect category aliases (optional enhancement)
        // e.g. "hammer" could autoselect category "Tools" if we had that logic.

        // Clean up whitespace
        searchQuery = searchQuery.trim().replace(/\s+/g, ' ');

        onSearch({
            query: searchQuery,
            sortBy,
            filterVerified
        });
    };

    return (
        <form onSubmit={handleSearch} className="relative w-full max-w-2xl mx-auto mb-8 group">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none z-10">
                <Search className="h-5 w-5 text-muted group-focus-within:text-primary-500 transition-colors" />
            </div>
            <input
                type="text"
                className="block w-full pl-12 pr-12 py-4 bg-white/60 backdrop-blur-xl border border-white/60 rounded-2xl leading-5 placeholder-muted text-heading font-medium focus:outline-none focus:ring-2 focus:ring-primary-400 focus:bg-white transition-all shadow-glass relative z-0"
                placeholder="Try 'cheap verified hammer' or 'premium drill'..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
            <div className="absolute inset-y-0 right-0 pr-5 flex items-center pointer-events-none z-10">
                <Sparkles className="h-5 w-5 text-primary-400 opacity-50 group-focus-within:opacity-100 transition-opacity" />
            </div>
        </form>
    );
};

export default SmartSearch;
