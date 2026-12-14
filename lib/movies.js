import { cacheLife } from 'next/cache';
import { getLotteMovies } from '@/lib/lotte';
import { getMegaboxMovies } from '@/lib/megabox';
import { mergeMovies } from '@/lib/merge';

// 결과: { movies: 영화 배열, failed: 응답하지 않은 극장 이름 배열 }
export async function getMovies() {
  'use cache';

  // allSettled: 한 극장이 실패해도 나머지 극장 데이터는 살린다
  const [lotte, megabox] = await Promise.allSettled([
    getLotteMovies(),
    getMegaboxMovies(),
  ]);

  const failed = [];
  if (lotte.status === 'rejected') failed.push('롯데시네마');
  if (megabox.status === 'rejected') failed.push('메가박스');

  if (failed.length > 0) {
    cacheLife('minutes'); // 실패한 결과는 짧게만 저장하고 곧 다시 시도한다
  } else {
    cacheLife('hours'); // 한 시간 동안은 저장해 둔 결과를 그대로 쓴다
  }

  const movies = mergeMovies(
    lotte.status === 'fulfilled' ? lotte.value : [],
    megabox.status === 'fulfilled' ? megabox.value : []
  );

  return { movies, failed };
}

export async function getMovie(id) {
  const { movies } = await getMovies();
  return movies.find((movie) => movie.id === id);
}
