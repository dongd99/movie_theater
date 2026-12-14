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

export async function getMovies() {
  'use cache';
  cacheLife('hours'); // 한 시간 동안은 저장해 둔 결과를 그대로 쓴다

  const [lotteMovies, megaboxMovies] = await Promise.all([
    getLotteMovies(),
    getMegaboxMovies(),
  ]);

  return mergeMovies(lotteMovies, megaboxMovies);
}

export async function getMovie(id) {
  const movies = await getMovies();
  return movies.find((movie) => movie.id === id);
}
