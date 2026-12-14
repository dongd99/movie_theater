// 찜 목록은 영화 id 배열로 브라우저(localStorage)에 저장한다
const STORAGE_KEY = 'movie-wishlist';

export function loadWishlist() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : [];
}

export function saveWishlist(wishlist) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlist));
}
