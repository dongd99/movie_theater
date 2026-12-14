import Link from 'next/link';
import CompareStat from '@/components/CompareStat';
import GradeBadge from '@/components/GradeBadge';
import WishButton from '@/components/WishButton';
import StarRating from '@/components/StarRating';

export default function MovieCard({ movie, wished = false, onToggleWish, myRating = 0, onRate }) {
  const { id, title, genre, grade, runtime, releaseDate, poster, lotte, megabox } = movie;

  return (
    <div className="movie-card">
      <Link href={`/movie/${id}`} className="poster">
        {poster ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={poster} alt={`${title} 포스터`} loading="lazy" />
        ) : (
          <span className="no-poster">🎬</span>
        )}
      </Link>

      <div className="movie-body">
        <h3>
          <GradeBadge grade={grade} />
          <Link href={`/movie/${id}`}>{title}</Link>
        </h3>
        <p className="meta">
          {genre}
          {runtime && ` · ${runtime}분`}
          {releaseDate && ` · ${releaseDate} 개봉`}
        </p>

        <div className="stat-head">
          <span />
          <span className="lotte">롯데</span>
          <span className="megabox">메가</span>
        </div>
        <CompareStat label="예매율" lotte={lotte?.bookingRate} megabox={megabox?.bookingRate} unit="%" />
        <CompareStat label="순위" lotte={lotte?.rank} megabox={megabox?.rank} unit="위" digits={0} lowerIsBetter />
        <CompareStat label="관람평" lotte={lotte?.rating} megabox={megabox?.rating} />

        <div className="my-rating">
          <span className="stat-label">내 평점</span>
          <StarRating rating={myRating} onChange={(n) => onRate(id, n)} />
        </div>

        <div className="card-actions">
          {!lotte && <span className="only">메가박스 단독</span>}
          {!megabox && <span className="only">롯데시네마 단독</span>}
          <WishButton wished={wished} onToggle={() => onToggleWish(id)} />
        </div>
      </div>
    </div>
  );
}
