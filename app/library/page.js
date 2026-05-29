'use client';
import { useState } from 'react';
import { useLibrary, STATUS } from '@/lib/useLibrary';
import BookCard from '@/components/BookCard';
import Link from 'next/link';

const TABS = [
  { key: STATUS.READING, label: '📖 Reading', color: 'text-blue-700 border-blue-400' },
  { key: STATUS.WANT, label: '🔖 Want to Read', color: 'text-brand-700 border-brand-400' },
  { key: STATUS.FINISHED, label: '✅ Finished', color: 'text-green-700 border-green-400' },
];

export default function LibraryPage() {
  const { byStatus } = useLibrary();
  const [active, setActive] = useState(STATUS.READING);

  const books = byStatus(active);
  const counts = {
    [STATUS.READING]: byStatus(STATUS.READING).length,
    [STATUS.WANT]: byStatus(STATUS.WANT).length,
    [STATUS.FINISHED]: byStatus(STATUS.FINISHED).length,
  };
  const total = Object.values(counts).reduce((a, b) => a + b, 0);

  return (
    <div>
      <div className="flex items-baseline justify-between mb-5">
        <h1 className="text-2xl font-bold text-brand-800">My Library</h1>
        {total > 0 && <p className="text-sm text-gray-500">{total} book{total !== 1 ? 's' : ''} total</p>}
      </div>

      {total === 0 ? (
        <div className="text-center py-20">
          <p className="text-4xl mb-4">📚</p>
          <p className="text-lg font-medium text-gray-700">Your library is empty</p>
          <p className="text-sm text-gray-500 mt-1 mb-5">Search for books and add them to get started.</p>
          <Link href="/discover" className="bg-brand-600 hover:bg-brand-700 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-colors">
            Discover Books
          </Link>
        </div>
      ) : (
        <>
          <div className="flex gap-3 mb-6 border-b-2 border-brand-100">
            {TABS.map(tab => (
              <button
                key={tab.key}
                onClick={() => setActive(tab.key)}
                className={`pb-2 text-sm font-medium border-b-2 transition-colors -mb-0.5 ${
                  active === tab.key ? tab.color : 'text-gray-400 border-transparent hover:text-gray-600'
                }`}
              >
                {tab.label} ({counts[tab.key]})
              </button>
            ))}
          </div>

          {books.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              Nothing here yet.{' '}
              <Link href="/discover" className="text-brand-600 hover:underline">Find some books →</Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {books.map(book => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
