'use client';

import CompareStat from '@/components/CompareStat';
import FailedNotice from '@/components/FailedNotice';
import GradeBadge from '@/components/GradeBadge';
import MyRatingBoxNoSSR from '@/components/MyRatingBoxNoSSR';
import { useMovies } from '@/lib/useMovies';

// 상세 화면. 서버가 메가박스를 못 받았으면 브라우저에서 받아 와 채운다
export default function MovieDetailView({ id, movies: serverMovies, failed }) {
  const { movies, megaboxStatus } = useMovies(serverMovies, failed);
  const movie = movies.find((m) => m.id === id);

  if (!movie) {
    // 메가박스 단독 영화는 메가박스를 받아 온 뒤에야 찾을 수 있다
    if (megaboxStatus === 'loading') return <p className="loading">🎬 불러오는 중...</p>;
    return <p className="empty">영화를 찾을 수 없습니다. 상영이 끝났을 수 있습니다.</p>;
  }

  const { title, genre, grade, runtime, releaseDate, poster, synopsis, lotte, megabox } = movie;

  return (
    <>
      <FailedNotice failed={failed} megaboxStatus={megaboxStatus} />

      <article className="detail">
        <div className="detail-poster">
          {poster ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={poster} alt={`${title} 포스터`} />
          ) : (
            <span className="no-poster">🎬</span>
          )}
        </div>

        <div className="detail-body">
          <h1>
            <GradeBadge grade={grade} /> {title}
          </h1>
          <p className="meta">
            {genre}
            {runtime && ` · ${runtime}분`}
            {releaseDate && ` · ${releaseDate} 개봉`}
          </p>

          <h2>두 극장 비교</h2>
          <div className="detail-stats">
            <div className="stat-head">
              <span />
              <span className="lotte">롯데시네마</span>
              <span className="megabox">메가박스</span>
            </div>
            <CompareStat label="예매율" lotte={lotte?.bookingRate} megabox={megabox?.bookingRate} unit="%" />
            <CompareStat label="예매 순위" lotte={lotte?.rank} megabox={megabox?.rank} unit="위" digits={0} lowerIsBetter />
            <CompareStat label="관람평" lotte={lotte?.rating} megabox={megabox?.rating} />
          </div>

          <div className="book-links">
            {lotte ? (
              <a href={lotte.url} target="_blank" rel="noopener noreferrer" className="book lotte-bg">
                롯데시네마에서 보기
              </a>
            ) : (
              <span className="book disabled">롯데시네마 미상영</span>
            )}
            {megabox ? (
              <a href={megabox.url} target="_blank" rel="noopener noreferrer" className="book megabox-bg">
                메가박스에서 보기
              </a>
            ) : (
              <span className="book disabled">
                {megaboxStatus === 'loading' ? '메가박스 확인 중...' : '메가박스 미상영'}
              </span>
            )}
          </div>

          <h2>내 평점</h2>
          <MyRatingBoxNoSSR movieId={movie.id} />

          {synopsis && (
            <>
              <h2>줄거리</h2>
              <p className="synopsis">{synopsis}</p>
            </>
          )}
        </div>
      </article>
    </>
  );
}
