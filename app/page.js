'use client';
import { FEED, FRIENDS } from '@/lib/mockFriends';
import FeedItem from '@/components/FeedItem';
import Link from 'next/link';

export default function HomePage() {
  const recommendations = FEED.filter(a => a.type === 'recommend');

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Feed */}
      <div className="md:col-span-2">
        <h1 className="text-2xl font-bold mb-4 text-brand-800">Friend Activity</h1>
        <div className="flex flex-col gap-3">
          {FEED.map(activity => (
            <FeedItem key={activity.id} activity={activity} />
          ))}
        </div>
      </div>

      {/* Sidebar */}
      <div className="flex flex-col gap-5">
        {/* Friends */}
        <div className="bg-white rounded-2xl border border-brand-100 shadow-sm p-4">
          <h2 className="font-bold text-brand-800 mb-3">Friends</h2>
          <div className="flex flex-col gap-2">
            {FRIENDS.map(f => (
              <div key={f.id} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full ${f.color} flex items-center justify-center text-white text-xs font-bold`}>
                  {f.avatar}
                </div>
                <span className="text-sm font-medium">{f.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recommendations for you */}
        <div className="bg-white rounded-2xl border border-purple-200 shadow-sm p-4">
          <h2 className="font-bold text-purple-800 mb-3">💌 Recommended for You</h2>
          <div className="flex flex-col gap-3">
            {recommendations.map(r => {
              const friend = FRIENDS.find(f => f.id === r.friendId);
              return (
                <div key={r.id} className="text-sm">
                  <p className="font-medium text-brand-700">&ldquo;{r.bookTitle}&rdquo;</p>
                  <p className="text-gray-500 text-xs">from {friend?.name}</p>
                </div>
              );
            })}
          </div>
          <Link href="/discover" className="mt-3 block text-xs text-center text-purple-700 hover:underline">
            Search for these books →
          </Link>
        </div>

        {/* Quick actions */}
        <div className="bg-white rounded-2xl border border-brand-100 shadow-sm p-4">
          <h2 className="font-bold text-brand-800 mb-3">Quick Links</h2>
          <div className="flex flex-col gap-2">
            <Link href="/discover" className="text-sm text-brand-700 hover:underline">🔍 Discover books</Link>
            <Link href="/library" className="text-sm text-brand-700 hover:underline">📚 My library</Link>
            <Link href="/library?tab=finished" className="text-sm text-brand-700 hover:underline">✅ Books I've finished</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
