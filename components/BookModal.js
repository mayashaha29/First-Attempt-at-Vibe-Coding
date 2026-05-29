'use client';
import Image from 'next/image';
import { useState } from 'react';
import { STATUS } from '@/lib/useLibrary';
import StarRating from './StarRating';

export default function BookModal({ book, entry, onClose, onAdd, onRemove, onRate }) {
  const [copied, setCopied] = useState(false);

  const recommend = () => {
    navigator.clipboard.writeText(`Check out "${book.title}" by ${book.authors?.join(', ')} — I think you'd love it!`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
        <div className="flex gap-4 p-5">
          <div className="flex-shrink-0 relative w-28 h-40 bg-brand-50 rounded-xl overflow-hidden">
            {book.cover ? (
              <Image src={book.cover} alt={book.title} fill className="object-contain" unoptimized />
            ) : (
              <div className="h-full flex items-center justify-center text-4xl">📖</div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <h2 className="font-bold text-lg leading-tight">{book.title}</h2>
            <p className="text-sm text-gray-500 mt-0.5">{book.authors?.join(', ')}</p>
            {book.publishedDate && <p className="text-xs text-gray-400 mt-0.5">{book.publishedDate.slice(0, 4)}</p>}
            {book.pageCount && <p className="text-xs text-gray-400">{book.pageCount} pages</p>}

            <div className="mt-3">
              <p className="text-xs font-medium text-gray-500 mb-1">Your rating</p>
              <StarRating rating={entry?.rating} onRate={(r) => { if (entry) onRate(book.id, r); }} />
            </div>
          </div>
        </div>

        {book.description && (
          <div className="px-5 pb-3">
            <p className="text-sm text-gray-600 line-clamp-4">{book.description.replace(/<[^>]+>/g, '')}</p>
          </div>
        )}

        <div className="px-5 pb-5 flex flex-wrap gap-2">
          {entry ? (
            <>
              {entry.status !== STATUS.READING && (
                <button onClick={() => onAdd(book, STATUS.READING)} className="btn bg-blue-100 text-blue-800 hover:bg-blue-200">📖 Reading</button>
              )}
              {entry.status !== STATUS.WANT && (
                <button onClick={() => onAdd(book, STATUS.WANT)} className="btn bg-brand-100 text-brand-800 hover:bg-brand-200">🔖 Want</button>
              )}
              {entry.status !== STATUS.FINISHED && (
                <button onClick={() => onAdd(book, STATUS.FINISHED)} className="btn bg-green-100 text-green-800 hover:bg-green-200">✅ Finished</button>
              )}
              <button onClick={() => onRemove(book.id)} className="btn bg-red-50 text-red-600 hover:bg-red-100">Remove</button>
            </>
          ) : (
            <>
              <button onClick={() => onAdd(book, STATUS.WANT)} className="btn bg-brand-100 text-brand-800 hover:bg-brand-200">🔖 Want to Read</button>
              <button onClick={() => onAdd(book, STATUS.READING)} className="btn bg-blue-100 text-blue-800 hover:bg-blue-200">📖 Reading Now</button>
              <button onClick={() => onAdd(book, STATUS.FINISHED)} className="btn bg-green-100 text-green-800 hover:bg-green-200">✅ I've Read This</button>
            </>
          )}
          <button onClick={recommend} className="btn bg-purple-100 text-purple-800 hover:bg-purple-200">
            {copied ? '✓ Copied!' : '💌 Recommend'}
          </button>
          <button onClick={onClose} className="btn bg-gray-100 text-gray-600 hover:bg-gray-200 ml-auto">Close</button>
        </div>
      </div>
    </div>
  );
}
