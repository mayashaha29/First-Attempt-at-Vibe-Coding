export async function searchBooks(query) {
  if (!query) return [];
  const res = await fetch(
    `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=20&printType=books`
  );
  const data = await res.json();
  return (data.items || []).map(item => ({
    id: item.id,
    title: item.volumeInfo.title || 'Unknown Title',
    authors: item.volumeInfo.authors || ['Unknown Author'],
    cover: item.volumeInfo.imageLinks?.thumbnail?.replace('http:', 'https:') || null,
    description: item.volumeInfo.description || '',
    pageCount: item.volumeInfo.pageCount || null,
    publishedDate: item.volumeInfo.publishedDate || '',
    categories: item.volumeInfo.categories || [],
    averageRating: item.volumeInfo.averageRating || null,
  }));
}

export async function getBook(id) {
  const res = await fetch(`https://www.googleapis.com/books/v1/volumes/${id}`);
  const item = await res.json();
  return {
    id: item.id,
    title: item.volumeInfo.title || 'Unknown Title',
    authors: item.volumeInfo.authors || ['Unknown Author'],
    cover: item.volumeInfo.imageLinks?.thumbnail?.replace('http:', 'https:') || null,
    description: item.volumeInfo.description || '',
    pageCount: item.volumeInfo.pageCount || null,
    publishedDate: item.volumeInfo.publishedDate || '',
    categories: item.volumeInfo.categories || [],
    averageRating: item.volumeInfo.averageRating || null,
  };
}
