import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getMovies, getMovie } from '@/lib/movies';
import MovieDetailView from '@/components/MovieDetailView';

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
  return { title: movie ? movie.title : '영화 상세' };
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
  const { movies, failed } = await getMovies();
  const movie = movies.find((m) => m.id === id);

  // 메가박스 단독 영화(M…)는 서버가 메가박스를 못 받았을 때 브라우저에서 찾아본다
  const canFindInBrowser = id.startsWith('M') && failed.includes('메가박스');
  if (!movie && !canFindInBrowser) notFound();

  return <MovieDetailView id={id} movies={movies} failed={failed} />;
}
