'use client';
import { useState, useEffect, useCallback } from 'react';
import { searchBooks } from '@/lib/googleBooks';
import BookCard from '@/components/BookCard';

const TRENDING = [
  'literary fiction 2024',
  'booker prize',
  'mystery thriller',
  'science fiction',
  'historical fiction',
];

export default function DiscoverPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const doSearch = useCallback(async (q) => {
    if (!q.trim()) return;
    setLoading(true);
    setSearched(true);
    const books = await searchBooks(q);
    setResults(books);
    setLoading(false);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    doSearch(query);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4 text-brand-800">Discover Books</h1>

      <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search by title, author, or genre…"
          className="flex-1 border-2 border-brand-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-500 bg-white"
        />
        <button
          type="submit"
          className="bg-brand-600 hover:bg-brand-700 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-colors"
        >
          Search
        </button>
      </form>

      {!searched && (
        <div className="mb-8">
          <p className="text-sm text-gray-500 mb-2">Try searching for:</p>
          <div className="flex flex-wrap gap-2">
            {TRENDING.map(t => (
              <button
                key={t}
                onClick={() => { setQuery(t); doSearch(t); }}
                className="px-3 py-1.5 bg-white border border-brand-200 rounded-full text-sm text-brand-700 hover:bg-brand-50 transition-colors"
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      )}

      {loading && (
        <div className="text-center py-12 text-gray-500">Searching…</div>
      )}

      {!loading && searched && results.length === 0 && (
        <div className="text-center py-12 text-gray-500">No results found. Try a different search.</div>
      )}

      {!loading && results.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {results.map(book => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </div>
  );
}
