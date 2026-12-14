import { getMovies } from '@/lib/movies';

// GET /api/movies                    → 전체 영화
// GET /api/movies?theater=lotte      → 롯데시네마에서 상영하는 영화
// GET /api/movies?theater=megabox&genre=액션
export async function GET(request) {
  const theater = request.nextUrl.searchParams.get('theater');
  const genre = request.nextUrl.searchParams.get('genre');

  if (theater && theater !== 'lotte' && theater !== 'megabox') {
    return Response.json({ error: 'theater는 lotte 또는 megabox만 가능합니다.' }, { status: 400 });
  }

  const { movies } = await getMovies();

  const result = movies
    .filter((movie) => !theater || movie[theater] !== null)
    .filter((movie) => !genre || movie.genre === genre);

  return Response.json(result);
}
