import { removeDuplicates } from '@/lib/compare';

// 롯데시네마 웹사이트가 영화 목록을 그릴 때 부르는 주소
const LOTTE_URL = 'https://www.lottecinema.co.kr/LCWS/Movie/MovieData.aspx';

// moviePlayYN: 'Y' = 현재 상영작, 'N' = 상영 예정작
async function fetchLotteList(moviePlayYN) {
  const form = new FormData();
  form.append(
    'paramList',
    JSON.stringify({
      MethodName: 'GetMoviesToBe',
      channelType: 'HO',
      osType: 'W',
      osVersion: 'Mozilla/5.0',
      multiLanguageID: 'KR',
      division: 1,
      moviePlayYN,
      orderType: '1', // 예매율 순
      blockSize: 100,
      pageNo: 1,
      memberOnNo: '',
    })
  );

  const res = await fetch(LOTTE_URL, {
    method: 'POST',
    body: form,
    signal: AbortSignal.timeout(8000), // 8초 안에 답이 없으면 포기
  });
  if (!res.ok) throw new Error('롯데시네마 영화 정보를 가져오지 못했습니다.');

  const data = await res.json();
  return data.Movies.Items;
}

// '15' / '청불' / '전체' → 공통 등급 표기
function toGrade(name = '') {
  if (name.includes('청')) return '19';
  if (name.includes('12')) return '12';
  if (name.includes('15')) return '15';
  return '전체';
}

// 롯데시네마 원본 데이터 → 우리 사이트의 공통 모양
function toMovie(item, index) {
  return {
    code: item.RepresentationMovieCode,
    title: item.MovieNameKR,
    genre: item.MovieGenreName || '기타',
    grade: toGrade(item.ViewGradeNameKR),
    runtime: item.PlayTime || null,
    releaseDate: item.ReleaseDate ? item.ReleaseDate.slice(0, 10) : null, // '2026-12-03'
    poster: item.PosterURL ? item.PosterURL.replace('http://', 'https://') : null,
    synopsis: null,
    stats: {
      rank: index + 1,
      bookingRate: item.BookingRate,
      rating: item.ViewEvaluation > 0 ? item.ViewEvaluation : null,
      url: `https://www.lottecinema.co.kr/NLCHS/Movie/MovieDetailView?movie=${item.RepresentationMovieCode}`,
    },
  };
}

export async function getLotteMovies() {
  const [now, soon] = await Promise.all([fetchLotteList('Y'), fetchLotteList('N')]);

  const items = [...now, ...soon]
    .filter((item) => item.RepresentationMovieCode !== 'AD') // 광고 칸 제외
    .filter((item) => item.BookingYN === 'Y') // 예매 가능한 영화만
    .map((item) => ({ ...item, title: item.MovieNameKR }))
    .sort((a, b) => b.BookingRate - a.BookingRate); // 예매율 높은 순

  // 특별관 버전 중복을 지운 다음에 순위(index + 1)를 매긴다
  return removeDuplicates(items).map(toMovie);
}
