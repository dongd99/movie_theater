'use client';

export default function WishButton({ wished = false, onToggle }) {
  return (
    <button
      className={wished ? 'wish-btn on' : 'wish-btn'}
      onClick={onToggle}
      aria-label={wished ? '찜 취소' : '찜하기'}
    >
      {wished ? '♥' : '♡'}
    </button>
  );
}
