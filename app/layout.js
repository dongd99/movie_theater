import './globals.css';
import Header from '@/components/Header';

export const metadata = {
  title: {
    default: '무비 비교 · 롯데시네마 vs 메가박스',
    template: '%s | 무비 비교', // 하위 페이지 제목이 %s 자리에 들어간다
  },
  description: '롯데시네마와 메가박스의 예매율, 예매 순위, 관람평을 한눈에 비교합니다.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <Header />
        {children}
        <footer className="site-footer">
          데이터 출처: 롯데시네마 · 메가박스 웹사이트 (1시간마다 갱신). 예매는 각 극장 사이트에서 해 주세요.
        </footer>
      </body>
    </html>
  );
}
