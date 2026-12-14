'use client';

import { useState, useEffect } from 'react';
import MovieCard from '@/components/MovieCard';
import CompareTable from '@/components/CompareTable';
import FailedNotice from '@/components/FailedNotice';
import { useMovies } from '@/lib/useMovies';
import { totalBookingRate, averageRating } from '@/lib/compare';
import { loadWishlist, saveWishlist } from '@/lib/wishlist';
import { loadMyRatings, saveMyRatings, updateRating } from '@/lib/myRatings';

const SHOWINGS = [
  { key: 'all', label: '전체' },
  { key: 'both', label: '두 극장 모두' },
  { key: 'lotte', label: '롯데시네마 단독' },
  { key: 'megabox', label: '메가박스 단독' },
];

const SORTS = [
  { key: 'booking', label: '예매율 합계순' },
  { key: 'rating', label: '관람평 평균순' },
  { key: 'release', label: '최신 개봉순' },
  { key: 'mine', label: '내 평점순' },
];

// 정렬 기준마다 비교 함수
const SORT_FUNCTIONS = {
  booking: (a, b) => totalBookingRate(b) - totalBookingRate(a),
  rating: (a, b) => (averageRating(b) ?? -1) - (averageRating(a) ?? -1),
  release: (a, b) => (b.releaseDate ?? '').localeCompare(a.releaseDate ?? ''),
};

function matchShowing(movie, showing) {
  if (showing === 'both') return movie.lotte && movie.megabox;
  if (showing === 'lotte') return movie.lotte && !movie.megabox;
  if (showing === 'megabox') return movie.megabox && !movie.lotte;
  return true;
}

export default function MovieBoard({ movies: serverMovies, failed }) {
  // 서버 목록 + (필요하면) 브라우저에서 받아 온 메가박스 목록
  const { movies, megaboxStatus } = useMovies(serverMovies, failed);

  const [keyword, setKeyword] = useState('');
  const [genre, setGenre] = useState('전체');
  const [showing, setShowing] = useState('all');
  const [sort, setSort] = useState('booking');
  const [view, setView] = useState('card');

  // 초기값 함수: 처음 한 번만 실행 → 저장된 찜 목록 불러오기
  const [wishlist, setWishlist] = useState(() => loadWishlist());

  // wishlist가 바뀔 때마다 localStorage에 저장
  useEffect(() => {
    saveWishlist(wishlist);
  }, [wishlist]);

  // 내 평점: { 영화 id: 별 개수 } — 찜 목록과 같은 방식으로 불러오고 저장
  const [myRatings, setMyRatings] = useState(() => loadMyRatings());

  useEffect(() => {
    saveMyRatings(myRatings);
  }, [myRatings]);

  function rateMovie(id, rating) {
    setMyRatings(updateRating(myRatings, id, rating));
  }

  // 파생 데이터: state가 아니라 렌더링할 때마다 계산
  const genres = ['전체', ...new Set(movies.map((movie) => movie.genre))];
  const bothCount = movies.filter((movie) => movie.lotte && movie.megabox).length;

  const filtered = movies
    .filter((movie) => genre === '전체' || movie.genre === genre)
    .filter((movie) => matchShowing(movie, showing))
    .filter((movie) => movie.title.includes(keyword.trim()));

  const ratedCount = Object.keys(myRatings).length;

  // 내 평점순은 myRatings state가 필요해서 여기서 만든다 (평가 안 한 영화는 0점 취급)
  const sortFunction =
    sort === 'mine'
      ? (a, b) => (myRatings[b.id] ?? 0) - (myRatings[a.id] ?? 0)
      : SORT_FUNCTIONS[sort];
  const sorted = [...filtered].sort(sortFunction); // 원본을 바꾸지 않도록 복사 후 정렬

  function toggleWish(id) {
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter((wishId) => wishId !== id));
    } else {
      setWishlist([...wishlist, id]);
    }
  }

  // 빈 데이터: 극장에서 받은 영화가 한 편도 없을 때
  if (movies.length === 0) {
    return (
      <section>
        <FailedNotice failed={failed} megaboxStatus={megaboxStatus} />
        {megaboxStatus !== 'loading' && (
          <p className="empty">현재 상영 정보가 없습니다. 잠시 뒤 다시 확인해 주세요.</p>
        )}
      </section>
    );
  }

  return (
    <section>
      <FailedNotice failed={failed} megaboxStatus={megaboxStatus} />

      <div className="summary">
        <div className="summary-item">전체 <b>{movies.length}</b>편</div>
        <div className="summary-item">두 극장 모두 상영 <b>{bothCount}</b>편</div>
        <div className="summary-item">찜 <b>{wishlist.length}</b>편</div>
        <div className="summary-item">내가 평가 <b>{ratedCount}</b>편</div>
      </div>

      <input
        className="search"
        type="text"
        placeholder="영화 제목을 입력하세요"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      <div className="tabs">
        {SHOWINGS.map((item) => (
          <button
            key={item.key}
            className={showing === item.key ? 'tab active' : 'tab'}
            onClick={() => setShowing(item.key)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="tabs">
        {genres.map((g) => (
          <button
            key={g}
            className={genre === g ? 'tab small active' : 'tab small'}
            onClick={() => setGenre(g)}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="toolbar">
        <span>검색 결과 {sorted.length}편</span>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          {SORTS.map((item) => (
            <option key={item.key} value={item.key}>{item.label}</option>
          ))}
        </select>
        <div className="view-toggle">
          <button className={view === 'card' ? 'active' : ''} onClick={() => setView('card')}>카드</button>
          <button className={view === 'table' ? 'active' : ''} onClick={() => setView('table')}>표</button>
        </div>
      </div>

      {sorted.length === 0 ? (
        <p className="empty">조건에 맞는 영화가 없습니다.</p>
      ) : view === 'card' ? (
        <div className="movie-grid">
          {sorted.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              wished={wishlist.includes(movie.id)}
              onToggleWish={toggleWish}
              myRating={myRatings[movie.id] ?? 0}
              onRate={rateMovie}
            />
          ))}
        </div>
      ) : (
        <CompareTable
          movies={sorted}
          wishlist={wishlist}
          onToggleWish={toggleWish}
          myRatings={myRatings}
          onRate={rateMovie}
        />
      )}
    </section>
  );
}
