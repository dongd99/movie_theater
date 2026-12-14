'use client';

import { useState, useEffect } from 'react';
import StarRating from '@/components/StarRating';
import { loadMyRatings, saveMyRatings, updateRating } from '@/lib/myRatings';

// 상세 페이지용: 영화 한 편의 내 평점을 스스로 불러오고 저장한다
export default function MyRatingBox({ movieId }) {
  const [myRatings, setMyRatings] = useState(() => loadMyRatings());

  useEffect(() => {
    saveMyRatings(myRatings);
  }, [myRatings]);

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
