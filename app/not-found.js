import Link from 'next/link';

export default function NotFound() {
  return (
    <main>
      <h1>😢 영화를 찾을 수 없습니다</h1>
      <p className="lead">주소가 잘못되었거나 상영이 끝난 영화입니다.</p>
      <Link href="/" className="back">← 비교판으로 돌아가기</Link>
    </main>
  );
}
