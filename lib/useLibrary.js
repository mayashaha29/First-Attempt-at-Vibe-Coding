'use client';
import { useState, useEffect, useCallback } from 'react';

export const STATUS = {
  READING: 'reading',
  WANT: 'want',
  FINISHED: 'finished',
};

export function useLibrary() {
  const [library, setLibrary] = useState({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem('shelfie-library');
      if (saved) setLibrary(JSON.parse(saved));
    } catch {}
  }, []);

  const save = useCallback((next) => {
    setLibrary(next);
    localStorage.setItem('shelfie-library', JSON.stringify(next));
  }, []);

  const addBook = useCallback((book, status) => {
    save({
      ...library,
      [book.id]: { ...book, status, rating: library[book.id]?.rating || null, addedAt: Date.now() },
    });
  }, [library, save]);

  const removeBook = useCallback((bookId) => {
    const next = { ...library };
    delete next[bookId];
    save(next);
  }, [library, save]);

  const rateBook = useCallback((bookId, rating) => {
    if (!library[bookId]) return;
    save({ ...library, [bookId]: { ...library[bookId], rating } });
  }, [library, save]);

  const getBook = useCallback((bookId) => library[bookId] || null, [library]);

  const byStatus = useCallback((status) =>
    Object.values(library).filter(b => b.status === status).sort((a, b) => b.addedAt - a.addedAt),
    [library]
  );

  return { library, addBook, removeBook, rateBook, getBook, byStatus };
}
