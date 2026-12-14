'use client';

import dynamic from 'next/dynamic';

// ssr: false → localStorage를 쓰는 MovieBoard는 브라우저에서만 그린다
const MovieBoard = dynamic(() => import('@/components/MovieBoard'), {
  ssr: false,
  loading: () => <p className="empty">비교판을 불러오는 중...</p>,
});

export default function MovieBoardNoSSR({ movies, failed }) {
  return <MovieBoard movies={movies} failed={failed} />;
}
