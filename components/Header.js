import Link from 'next/link';

export default function Header() {
  return (
    <header className="site-header">
      <Link href="/" className="logo">🎬 무비 비교</Link>
      <nav>
        <Link href="/">비교하기</Link>
        <Link href="/wishlist">찜 목록</Link>
      </nav>
    </header>
  );
}
