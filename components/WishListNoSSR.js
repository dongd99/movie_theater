'use client';

import dynamic from 'next/dynamic';

// ssr: false → localStorage를 쓰는 WishList는 브라우저에서만 그린다
const WishList = dynamic(() => import('@/components/WishList'), {
  ssr: false,
  loading: () => <p className="empty">찜 목록을 불러오는 중...</p>,
});

export default function WishListNoSSR({ movies, failed }) {
  return <WishList movies={movies} failed={failed} />;
}
