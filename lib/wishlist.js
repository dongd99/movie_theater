import { useStored } from '@/lib/useStored';

// 찜 목록은 영화 id 배열로 브라우저(localStorage)에 저장한다
const STORAGE_KEY = 'movie-wishlist';
const EMPTY = [];

// const [wishlist, setWishlist] = useWishlist();
// 메인·찜 목록 어디서 바꿔도 모든 화면이 같은 값을 본다
export function useWishlist() {
  return useStored(STORAGE_KEY, EMPTY);
}
