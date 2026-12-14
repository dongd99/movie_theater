import { betterSide } from '@/lib/compare';

// 숫자 하나를 두 극장 나란히 보여 주고, 더 좋은 쪽을 강조한다
export default function CompareStat({ label, lotte, megabox, unit = '', digits = 1, lowerIsBetter = false }) {
  const win = betterSide(lotte, megabox, lowerIsBetter);

  function show(value) {
    if (value == null) return '–';
    return value.toFixed(digits) + unit;
  }

  return (
    <div className="stat-row">
      <span className="stat-label">{label}</span>
      <span className={win === 'lotte' ? 'stat lotte win' : 'stat lotte'}>{show(lotte)}</span>
      <span className={win === 'megabox' ? 'stat megabox win' : 'stat megabox'}>{show(megabox)}</span>
    </div>
  );
}
