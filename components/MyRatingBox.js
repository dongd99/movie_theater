'use client';

import StarRating from '@/components/StarRating';
import { useMyRatings, updateRating } from '@/lib/myRatings';

// 상세 페이지용: 영화 한 편의 내 평점
// 여기서 바꾼 값은 메인·찜 목록의 별점에도 바로 반영된다
export default function MyRatingBox({ movieId }) {
  const [myRatings, setMyRatings] = useMyRatings();
  const rating = myRatings[movieId] ?? 0;

  return (
    <div className="my-rating big">
      <StarRating
        rating={rating}
        onChange={(n) => setMyRatings(updateRating(myRatings, movieId, n))}
      />
      <span className="my-rating-text">
        {rating === 0 ? '아직 평가하지 않았어요' : `${rating}점을 주었어요`}
      </span>
    </div>
  );
}
