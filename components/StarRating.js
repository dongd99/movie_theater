'use client';

// 별 5개 버튼. 누른 별까지 ★, 나머지는 ☆ (example-book의 BookCard 별점과 같은 방식)
// 이미 선택한 별을 한 번 더 누르면 평점을 지운다(0)
export default function StarRating({ rating = 0, onChange }) {
  return (
    <span className="stars">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          className="star"
          onClick={() => onChange(n === rating ? 0 : n)}
          aria-label={`${n}점`}
        >
          {n <= rating ? '★' : '☆'}
        </button>
      ))}
    </span>
  );
}
