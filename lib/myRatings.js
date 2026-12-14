import { useStored } from '@/lib/useStored';

// 내 평점은 { 영화 id: 별 개수 } 객체로 브라우저(localStorage)에 저장한다
// 예: { L25284: 5, M26074000: 3 }
const STORAGE_KEY = 'movie-my-ratings';
const EMPTY = {};

// const [myRatings, setMyRatings] = useMyRatings();
// 메인·찜 목록·상세 어디서 바꿔도 모든 화면이 같은 값을 본다
export function useMyRatings() {
  return useStored(STORAGE_KEY, EMPTY);
}

// 불변성: 기존 객체를 고치지 않고 새 객체를 만들어 돌려준다
// rating이 0이면 평점을 지운다
export function updateRating(myRatings, id, rating) {
  if (rating === 0) {
    const copy = { ...myRatings }; // 복사본에서만 지운다
    delete copy[id];
    return copy;
  }
  return { ...myRatings, [id]: rating };
}
