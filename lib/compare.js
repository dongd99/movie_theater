// 서버와 브라우저 양쪽에서 쓰는 비교용 계산 함수 (파생 데이터)

export const THEATERS = [
  { key: 'lotte', label: '롯데시네마' },
  { key: 'megabox', label: '메가박스' },
];

// 두 극장의 제목 표기를 맞춰서 같은 영화인지 비교하기 위한 열쇠
// '(인피니티비전)어벤져스: 둠스데이' → '어벤져스둠스데이'
export function makeKey(title) {
  return title
    .replace(/^[([][^)\]]*[)\]]\s*/, '') // 맨 앞의 (특별관) [이벤트] 표시 제거
    .replace(/[^가-힣a-zA-Z0-9]/g, '') // 띄어쓰기·기호 제거
    .toLowerCase();
}

// 같은 영화가 특별관 버전 등으로 여러 번 나오면 첫 번째(예매율 높은 쪽)만 남긴다
export function removeDuplicates(movies) {
  const seen = new Set();
  return movies.filter((movie) => {
    const key = makeKey(movie.title);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

// 두 극장 예매율의 합 (상영하지 않는 극장은 0)
export function totalBookingRate(movie) {
  return (movie.lotte?.bookingRate ?? 0) + (movie.megabox?.bookingRate ?? 0);
}

// 평점이 있는 극장들의 평균, 하나도 없으면 null
export function averageRating(movie) {
  const ratings = [movie.lotte?.rating, movie.megabox?.rating].filter((r) => r != null);
  if (ratings.length === 0) return null;
  return ratings.reduce((sum, r) => sum + r, 0) / ratings.length;
}

// 두 극장 값 중 더 좋은 쪽: 'lotte' | 'megabox' | null(같거나 한쪽만 있음)
export function betterSide(lotteValue, megaboxValue, lowerIsBetter = false) {
  if (lotteValue == null || megaboxValue == null || lotteValue === megaboxValue) return null;
  const lotteWins = lowerIsBetter ? lotteValue < megaboxValue : lotteValue > megaboxValue;
  return lotteWins ? 'lotte' : 'megabox';
}
