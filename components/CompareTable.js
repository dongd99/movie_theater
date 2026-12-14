import Link from 'next/link';
import { betterSide } from '@/lib/compare';
import GradeBadge from '@/components/GradeBadge';
import WishButton from '@/components/WishButton';
import StarRating from '@/components/StarRating';

// 롯데·메가박스 칸 한 쌍. 더 좋은 쪽에 win 표시
function PairCells({ lotte, megabox, unit = '', digits = 1, lowerIsBetter = false }) {
  const win = betterSide(lotte, megabox, lowerIsBetter);
  const show = (value) => (value == null ? '–' : value.toFixed(digits) + unit);

  return (
    <>
      <td className={win === 'lotte' ? 'num lotte win' : 'num lotte'}>{show(lotte)}</td>
      <td className={win === 'megabox' ? 'num megabox win' : 'num megabox'}>{show(megabox)}</td>
    </>
  );
}

export default function CompareTable({ movies, wishlist, onToggleWish, myRatings, onRate }) {
  return (
    <div className="table-wrap">
      <table className="compare-table">
        <thead>
          <tr>
            <th rowSpan={2}>찜</th>
            <th rowSpan={2} className="left">영화</th>
            <th colSpan={2}>예매율</th>
            <th colSpan={2}>예매 순위</th>
            <th colSpan={2}>관람평</th>
            <th rowSpan={2}>내 평점</th>
          </tr>
          <tr>
            <th className="lotte">롯데</th>
            <th className="megabox">메가</th>
            <th className="lotte">롯데</th>
            <th className="megabox">메가</th>
            <th className="lotte">롯데</th>
            <th className="megabox">메가</th>
          </tr>
        </thead>
        <tbody>
          {movies.map((movie) => (
            <tr key={movie.id}>
              <td>
                <WishButton
                  wished={wishlist.includes(movie.id)}
                  onToggle={() => onToggleWish(movie.id)}
                />
              </td>
              <td className="left">
                <GradeBadge grade={movie.grade} />
                <Link href={`/movie/${movie.id}`}>{movie.title}</Link>
                <span className="meta"> {movie.genre}</span>
              </td>
              <PairCells lotte={movie.lotte?.bookingRate} megabox={movie.megabox?.bookingRate} unit="%" />
              <PairCells lotte={movie.lotte?.rank} megabox={movie.megabox?.rank} unit="위" digits={0} lowerIsBetter />
              <PairCells lotte={movie.lotte?.rating} megabox={movie.megabox?.rating} />
              <td>
                <StarRating
                  rating={myRatings[movie.id] ?? 0}
                  onChange={(n) => onRate(movie.id, n)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
