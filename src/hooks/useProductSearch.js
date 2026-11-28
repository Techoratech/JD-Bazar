import { useState, useEffect, useMemo, useRef } from 'react';
import Fuse from 'fuse.js';
import { PRODUCTS, CATEGORIES } from '../data/products';

export function useProductSearch(language = 'hi') {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  
  // Recent searches saved in localStorage
  const [recentSearches, setRecentSearches] = useState(() => {
    try {
      const saved = localStorage.getItem('jd_bazar_recent_searches');
      return saved ? JSON.parse(saved) : ["दूध", "आटा", "चावल"];
    } catch {
      return ["दूध", "आटा", "चावल"];
    }
  });

  // Debounce query ~250ms
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query.trim());
    }, 250);
    return () => clearTimeout(timer);
  }, [query]);

  // Configure Fuse.js on PRODUCTS
  const productFuse = useMemo(() => {
    return new Fuse(PRODUCTS, {
      keys: [
        { name: 'name_en', weight: 0.35 },
        { name: 'name_hi', weight: 0.35 },
        { name: 'keywords', weight: 0.2 },
        { name: 'category', weight: 0.1 }
      ],
      threshold: 0.4, // Good balance for typos & fuzzy matching
      ignoreLocation: true,
      minMatchCharLength: 2
    });
  }, []);

  // Configure Fuse.js on CATEGORIES
  const categoryFuse = useMemo(() => {
    return new Fuse(CATEGORIES, {
      keys: [
        { name: 'name_en', weight: 0.4 },
        { name: 'name_hi', weight: 0.4 },
        { name: 'keywords', weight: 0.2 }
      ],
      threshold: 0.4,
      ignoreLocation: true
    });
  }, []);

  // Compute matching products & categories
  const { matchingProducts, matchingCategories } = useMemo(() => {
    if (!debouncedQuery) {
      return { matchingProducts: [], matchingCategories: [] };
    }

    const prodResults = productFuse.search(debouncedQuery).map(res => res.item);
    const catResults = categoryFuse.search(debouncedQuery).map(res => res.item);

    return {
      matchingProducts: prodResults.slice(0, 8),
      matchingCategories: catResults.slice(0, 3)
    };
  }, [debouncedQuery, productFuse, categoryFuse]);

  // Add to recent searches (up to 5)
  const addRecentSearch = (term) => {
    if (!term || !term.trim()) return;
    const clean = term.trim();
    setRecentSearches(prev => {
      const filtered = prev.filter(t => t.toLowerCase() !== clean.toLowerCase());
      const updated = [clean, ...filtered].slice(0, 5);
      try {
        localStorage.setItem('jd_bazar_recent_searches', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    try {
      localStorage.removeItem('jd_bazar_recent_searches');
    } catch (e) {
      console.error(e);
    }
  };

  return {
    query,
    setQuery,
    debouncedQuery,
    isOpen,
    setIsOpen,
    matchingProducts,
    matchingCategories,
    recentSearches,
    addRecentSearch,
    clearRecentSearches
  };
}
