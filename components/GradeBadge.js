// 관람 등급 배지: '전체' · '12' · '15' · '19'
const GRADE_CLASS = { 전체: 'grade-all', 12: 'grade-12', 15: 'grade-15', 19: 'grade-19' };

export default function GradeBadge({ grade }) {
  return <span className={`grade ${GRADE_CLASS[grade]}`}>{grade === '전체' ? 'ALL' : grade}</span>;
}
