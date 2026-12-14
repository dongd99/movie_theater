import { getMovies } from '@/lib/movies';
import WishListNoSSR from '@/components/WishListNoSSR';

export const metadata = {
  title: '찜 목록', // → "찜 목록 | 무비 비교"
};

export default async function WishlistPage() {
  const { movies, failed } = await getMovies();

  return (
    <main>
      <h1>♥ 찜 목록</h1>
      <p className="lead">찜한 영화만 모아 두 극장을 비교합니다. 이 브라우저에만 저장됩니다.</p>
      <WishListNoSSR movies={movies} failed={failed} />
    </main>
  );
}
