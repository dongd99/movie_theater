import { removeDuplicates } from '@/lib/compare';

// 메가박스 웹사이트가 영화 목록을 그릴 때 부르는 주소
const MEGABOX_URL = 'https://www.megabox.co.kr/on/oh/oha/Movie/selectMovieList.do';
const IMAGE_HOST = 'https://img.megabox.co.kr';

// 메가박스 제목에 섞여 오는 &#39; 같은 HTML 문자를 원래 글자로 되돌린다
function decode(text = '') {
  return text
    .replace(/&#(\d+);/g, (_, num) => String.fromCharCode(num))
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

// '12세이상관람가' / '청소년관람불가' → 공통 등급 표기
function toGrade(name = '') {
  if (name.includes('청소년')) return '19';
  if (name.includes('12')) return '12';
  if (name.includes('15')) return '15';
  return '전체';
}

// 메가박스 원본 데이터 → 우리 사이트의 공통 모양
function toMovie(item, index) {
  return {
    code: item.rpstMovieNo,
    title: decode(item.movieNm),
    genre: '기타', // 메가박스 목록에는 장르가 없다
    grade: toGrade(item.admisClassNm),
    runtime: Number(item.playTime) || null,
    releaseDate: item.rfilmDe ? item.rfilmDe.replaceAll('.', '-') : null, // '2026-12-16'
    poster: item.imgPathNm ? IMAGE_HOST + item.imgPathNm : null,
    synopsis: item.movieSynopCn ? decode(item.movieSynopCn).trim() : null,
    stats: {
      rank: index + 1,
      bookingRate: item.boxoBokdRt,
      rating: item.admisYSpoint > 0 ? item.admisYSpoint : null,
      url: `https://www.megabox.co.kr/movie-detail?rpstMovieNo=${item.rpstMovieNo}`,
    },
  };
}

export async function getMegaboxMovies() {
  const res = await fetch(MEGABOX_URL, {
    method: 'POST',
    // text/plain으로 보내야 브라우저가 사전 확인(OPTIONS) 요청을 보내지 않는다.
    // 메가박스는 OPTIONS에는 답하지 않지만, 본문이 JSON이면 text/plain이어도 잘 읽는다.
    headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
    signal: AbortSignal.timeout(8000), // 8초 안에 답이 없으면 포기
    body: JSON.stringify({
      currentPage: '1',
      recordCountPerPage: '100',
      pageType: 'ticketing',
      ibxMovieNmSearch: '',
      onairYn: 'Y',
      specialType: '',
      specialYn: 'N',
    }),
  });
  if (!res.ok) throw new Error('메가박스 영화 정보를 가져오지 못했습니다.');

  const data = await res.json();

  const items = data.movieList
    .filter((item) => item.bokdAbleAt === 'Y') // 예매 가능한 영화만
    .map((item) => ({ ...item, title: decode(item.movieNm) }))
    .sort((a, b) => b.boxoBokdRt - a.boxoBokdRt); // 예매율 높은 순

  // 중복을 지운 다음에 순위(index + 1)를 매긴다
  return removeDuplicates(items).map(toMovie);
}
