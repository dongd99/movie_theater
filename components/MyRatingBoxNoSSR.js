'use client';

import dynamic from 'next/dynamic';

// ssr: false → localStorage를 쓰는 MyRatingBox는 브라우저에서만 그린다
const MyRatingBox = dynamic(() => import('@/components/MyRatingBox'), {
  ssr: false,
  loading: () => <p className="meta">내 평점을 불러오는 중...</p>,
});

export default function MyRatingBoxNoSSR({ movieId }) {
  return <MyRatingBox movieId={movieId} />;
}
