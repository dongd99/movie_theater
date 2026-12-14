// 두 극장 목록을 영화 한 편당 한 줄로 합치는 함수 (서버와 브라우저 양쪽에서 쓴다)
import { totalBookingRate, makeKey } from '@/lib/compare';

// 이미 합쳐진 영화 목록에 메가박스 목록을 더한다
export function addMegabox(movies, megaboxMovies) {
  const map = new Map(movies.map((movie) => [makeKey(movie.title), movie]));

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

// 롯데시네마 목록과 메가박스 목록을 합친다
// (각 목록의 중복은 lotte.js · megabox.js에서 이미 지웠다)
export function mergeMovies(lotteMovies, megaboxMovies) {
  const movies = lotteMovies.map((m) => ({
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
  }));

  return addMegabox(movies, megaboxMovies);
}
