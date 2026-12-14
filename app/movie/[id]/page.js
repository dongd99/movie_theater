import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getMovies, getMovie } from '@/lib/movies';
import CompareStat from '@/components/CompareStat';
import GradeBadge from '@/components/GradeBadge';

// 빌드할 때 미리 만들어 둘 주소 목록: /movie/L25284, /movie/M26074000 ...
export async function generateStaticParams() {
  const { movies } = await getMovies();

  // 빈 배열이면 빌드 오류 → 극장 데이터를 못 받았을 때는 자리표시용 주소 하나 (없는 영화 화면)
  if (movies.length === 0) return [{ id: 'placeholder' }];

  return movies.map((movie) => ({ id: movie.id }));
}

// 영화마다 다른 탭 제목
export async function generateMetadata({ params }) {
  const { id } = await params;
  const movie = await getMovie(id);
  return { title: movie ? movie.title : '없는 영화' };
}

export default function MovieDetailPage({ params }) {
  return (
    <main>
      <Link href="/" className="back">← 비교판으로</Link>

      <Suspense fallback={<p className="loading">🎬 불러오는 중...</p>}>
        <MovieDetail params={params} />
      </Suspense>
    </main>
  );
}

async function MovieDetail({ params }) {
  const { id } = await params; // 주소의 [id] 부분
  const movie = await getMovie(id);

  if (!movie) notFound();

  const { title, genre, grade, runtime, releaseDate, poster, synopsis, lotte, megabox } = movie;

  return (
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
            <span className="book disabled">메가박스 미상영</span>
          )}
        </div>

        {synopsis && (
          <>
            <h2>줄거리</h2>
            <p className="synopsis">{synopsis}</p>
          </>
        )}
      </div>
    </article>
  );
}
