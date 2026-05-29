'use client';

export default function StarRating({ rating, onRate, size = 'md' }) {
  const sz = size === 'sm' ? 'text-base' : 'text-2xl';
  return (
    <div className={`flex gap-0.5 ${sz}`}>
      {[1, 2, 3, 4, 5].map(n => (
        <button
          key={n}
          onClick={() => onRate?.(n)}
          className={`transition-transform ${onRate ? 'hover:scale-125 cursor-pointer' : 'cursor-default'} ${
            n <= (rating || 0) ? 'text-yellow-400' : 'text-gray-300'
          }`}
          aria-label={`${n} star${n > 1 ? 's' : ''}`}
        >
          ★
        </button>
      ))}
    </div>
  );
}
