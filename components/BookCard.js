'use client';
import Image from 'next/image';
import { useState } from 'react';
import { useLibrary, STATUS } from '@/lib/useLibrary';
import StarRating from './StarRating';
import BookModal from './BookModal';

export default function BookCard({ book }) {
  const { getBook, addBook, removeBook, rateBook } = useLibrary();
  const [showModal, setShowModal] = useState(false);
  const entry = getBook(book.id);

  return (
    <>
      <div className="bg-white rounded-2xl shadow-sm border border-brand-100 overflow-hidden flex flex-col hover:shadow-md transition-shadow">
        <button onClick={() => setShowModal(true)} className="flex-shrink-0 relative bg-brand-50 h-52 w-full">
          {book.cover ? (
            <Image src={book.cover} alt={book.title} fill className="object-contain p-2" unoptimized />
          ) : (
            <div className="h-full flex items-center justify-center text-brand-300 text-4xl">📖</div>
          )}
        </button>

        <div className="p-3 flex flex-col gap-2 flex-1">
          <button onClick={() => setShowModal(true)} className="text-left">
            <p className="font-semibold text-sm leading-tight line-clamp-2 hover:text-brand-700">{book.title}</p>
            <p className="text-xs text-gray-500 mt-0.5">{book.authors?.join(', ')}</p>
          </button>

          {entry?.rating && <StarRating rating={entry.rating} size="sm" />}

          <div className="mt-auto flex flex-col gap-1">
            {entry ? (
              <>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full w-fit ${statusStyle(entry.status)}`}>
                  {statusLabel(entry.status)}
                </span>
                <div className="flex gap-1">
                  {entry.status !== STATUS.READING && (
                    <button onClick={() => addBook(book, STATUS.READING)} className="btn-xs bg-brand-100 text-brand-800 hover:bg-brand-200">Reading</button>
                  )}
                  {entry.status !== STATUS.FINISHED && (
                    <button onClick={() => addBook(book, STATUS.FINISHED)} className="btn-xs bg-green-100 text-green-800 hover:bg-green-200">Finished</button>
                  )}
                  <button onClick={() => removeBook(book.id)} className="btn-xs bg-gray-100 text-gray-600 hover:bg-gray-200">Remove</button>
                </div>
              </>
            ) : (
              <div className="flex gap-1 flex-wrap">
                <button onClick={() => addBook(book, STATUS.WANT)} className="btn-xs bg-brand-100 text-brand-800 hover:bg-brand-200">+ Want</button>
                <button onClick={() => addBook(book, STATUS.READING)} className="btn-xs bg-blue-100 text-blue-800 hover:bg-blue-200">Reading</button>
                <button onClick={() => addBook(book, STATUS.FINISHED)} className="btn-xs bg-green-100 text-green-800 hover:bg-green-200">Finished</button>
              </div>
            )}
          </div>
        </div>
      </div>

      {showModal && (
        <BookModal book={book} entry={entry} onClose={() => setShowModal(false)}
          onAdd={addBook} onRemove={removeBook} onRate={rateBook} />
      )}
    </>
  );
}

function statusLabel(s) {
  return s === STATUS.READING ? '📖 Reading' : s === STATUS.FINISHED ? '✅ Finished' : '🔖 Want to read';
}

function statusStyle(s) {
  return s === STATUS.READING ? 'bg-blue-100 text-blue-700'
    : s === STATUS.FINISHED ? 'bg-green-100 text-green-700'
    : 'bg-brand-100 text-brand-700';
}
