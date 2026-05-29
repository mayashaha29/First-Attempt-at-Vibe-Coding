'use client';
import { FRIENDS } from '@/lib/mockFriends';
import StarRating from './StarRating';

function timeAgo(ts) {
  const diff = Date.now() - ts;
  const m = Math.floor(diff / 60000);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

export default function FeedItem({ activity }) {
  const friend = FRIENDS.find(f => f.id === activity.friendId);
  if (!friend) return null;

  const action = activity.type === 'reading' ? 'is reading'
    : activity.type === 'finished' ? 'finished'
    : activity.type === 'want' ? 'wants to read'
    : 'recommends';

  const accentColor = activity.type === 'recommend' ? 'border-purple-300 bg-purple-50'
    : activity.type === 'finished' ? 'border-green-300 bg-green-50'
    : activity.type === 'reading' ? 'border-blue-300 bg-blue-50'
    : 'border-brand-300 bg-brand-50';

  return (
    <div className={`rounded-2xl border-2 ${accentColor} p-4 flex gap-3`}>
      <div className={`w-10 h-10 rounded-full ${friend.color} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
        {friend.avatar}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-1 flex-wrap">
          <span className="font-semibold text-sm">{friend.name}</span>
          <span className="text-sm text-gray-500">{action}</span>
          <span className="font-semibold text-sm text-brand-700">&ldquo;{activity.bookTitle}&rdquo;</span>
          {activity.type === 'recommend' && (
            <span className="text-sm text-gray-500">→ you</span>
          )}
        </div>

        {activity.rating && (
          <div className="mt-1">
            <StarRating rating={activity.rating} size="sm" />
          </div>
        )}

        {activity.review && (
          <p className="mt-1.5 text-sm text-gray-700 italic">&ldquo;{activity.review}&rdquo;</p>
        )}

        <p className="text-xs text-gray-400 mt-1.5">{timeAgo(activity.timestamp)}</p>
      </div>
    </div>
  );
}
