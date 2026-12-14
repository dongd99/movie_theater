import { getMovies } from '@/lib/movies';
import MovieBoardNoSSR from '@/components/MovieBoardNoSSR';
import FailedNotice from '@/components/FailedNotice';

export default async function Home() {
  const { movies, failed } = await getMovies(); // 두 극장 데이터가 올 때까지 기다린다

  return (
    <main>
      <h1>오늘의 영화 비교</h1>
      <p className="lead">
        <span className="lotte">롯데시네마</span>와 <span className="megabox">메가박스</span>의
        예매율 · 예매 순위 · 관람평을 나란히 보여 줍니다. 더 높은 쪽이 굵게 표시됩니다.
      </p>
      <FailedNotice failed={failed} />
      <MovieBoardNoSSR movies={movies} />
    </main>
  );
}
