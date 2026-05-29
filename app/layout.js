import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata = {
  title: 'Shelfie — Social Reading',
  description: 'Discover, track, and share books with friends.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <Navbar />
        <main className="max-w-5xl mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
