'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import CompareTable from '@/components/CompareTable';
import FailedNotice from '@/components/FailedNotice';
import { loadWishlist, saveWishlist } from '@/lib/wishlist';
import { useMovies } from '@/lib/useMovies';
import { loadMyRatings, saveMyRatings, updateRating } from '@/lib/myRatings';

export default function WishList({ movies: serverMovies, failed }) {
  // 서버 목록 + (필요하면) 브라우저에서 받아 온 메가박스 목록
  const { movies, megaboxStatus } = useMovies(serverMovies, failed);
  const [wishlist, setWishlist] = useState(() => loadWishlist());

  useEffect(() => {
    saveWishlist(wishlist);
  }, [wishlist]);

  const [myRatings, setMyRatings] = useState(() => loadMyRatings());

  useEffect(() => {
    saveMyRatings(myRatings);
  }, [myRatings]);

  function rateMovie(id, rating) {
    setMyRatings(updateRating(myRatings, id, rating));
  }

  // 파생 데이터: 찜한 id 중 지금 상영 목록에 있는 영화만
  const wishedMovies = movies.filter((movie) => wishlist.includes(movie.id));
  const endedCount = wishlist.length - wishedMovies.length; // 상영이 끝난 영화 수

  // 두 극장을 모두 받아 왔을 때만 '상영이 끝났다'고 말할 수 있다
  const allLoaded = failed.every((name) => name === '메가박스') && megaboxStatus === 'done';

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
      <FailedNotice failed={failed} megaboxStatus={megaboxStatus} />

      <div className="toolbar">
        <span>찜한 영화 {wishedMovies.length}편</span>
        <button className="clear" onClick={clearWishlist}>전체 비우기</button>
      </div>

      {allLoaded && endedCount > 0 && (
        <p className="notice">상영이 끝나 목록에서 빠진 영화가 {endedCount}편 있습니다.</p>
      )}

      <CompareTable
        movies={wishedMovies}
        wishlist={wishlist}
        onToggleWish={removeWish}
        myRatings={myRatings}
        onRate={rateMovie}
      />
    </section>
  );
}
