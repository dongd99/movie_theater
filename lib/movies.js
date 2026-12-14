import { cacheLife } from 'next/cache';
import { getLotteMovies } from '@/lib/lotte';
import { getMegaboxMovies } from '@/lib/megabox';
import { totalBookingRate, makeKey } from '@/lib/compare';

// 롯데시네마 목록과 메가박스 목록을 영화 한 편당 한 줄로 합친다
// (각 목록의 중복은 lotte.js · megabox.js에서 이미 지웠다)
function mergeMovies(lotteMovies, megaboxMovies) {
  const map = new Map();

  for (const m of lotteMovies) {
    map.set(makeKey(m.title), {
      id: `L${m.code}`,
      title: m.title,
      genre: m.genre,
      grade: m.grade,
      runtime: m.runtime,
      releaseDate: m.releaseDate,
      poster: m.poster,
      synopsis: null,
      lotte: m.stats,
      megabox: null,
    });
  }

  for (const m of megaboxMovies) {
    const key = makeKey(m.title);
    const found = map.get(key);

    if (found) {
      // 이미 롯데시네마에 있는 영화 → 메가박스 수치만 채운다
      map.set(key, {
        ...found,
        poster: found.poster || m.poster,
        synopsis: m.synopsis,
        megabox: m.stats,
      });
    } else {
      map.set(key, {
        id: `M${m.code}`,
        title: m.title,
        genre: m.genre,
        grade: m.grade,
        runtime: m.runtime,
        releaseDate: m.releaseDate,
        poster: m.poster,
        synopsis: m.synopsis,
        lotte: null,
        megabox: m.stats,
      });
    }
  }

  // 두 극장 예매율 합이 높은 순서로
  return [...map.values()].sort((a, b) => totalBookingRate(b) - totalBookingRate(a));
}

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
