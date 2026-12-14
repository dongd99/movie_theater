'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import CompareTable from '@/components/CompareTable';
import { loadWishlist, saveWishlist } from '@/lib/wishlist';

export default function WishList({ movies }) {
  const [wishlist, setWishlist] = useState(() => loadWishlist());

  useEffect(() => {
    saveWishlist(wishlist);
  }, [wishlist]);

  // 파생 데이터: 찜한 id 중 지금 상영 목록에 있는 영화만
  const wishedMovies = movies.filter((movie) => wishlist.includes(movie.id));
  const endedCount = wishlist.length - wishedMovies.length; // 상영이 끝난 영화 수

  function removeWish(id) {
    setWishlist(wishlist.filter((wishId) => wishId !== id));
  }

  function clearWishlist() {
    setWishlist([]);
  }

  if (wishlist.length === 0) {
    return (
      <p className="empty">
        아직 찜한 영화가 없습니다. <Link href="/">비교하기</Link>에서 ♡를 눌러 보세요.
      </p>
    );
  }

  return (
    <section>
      <div className="toolbar">
        <span>찜한 영화 {wishedMovies.length}편</span>
        <button className="clear" onClick={clearWishlist}>전체 비우기</button>
      </div>

      {endedCount > 0 && (
        <p className="notice">상영이 끝나 목록에서 빠진 영화가 {endedCount}편 있습니다.</p>
      )}

      <CompareTable movies={wishedMovies} wishlist={wishlist} onToggleWish={removeWish} />
    </section>
  );
}
