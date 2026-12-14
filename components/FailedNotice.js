// 응답하지 않은 극장이 있으면 알려 주는 안내 문구
export default function FailedNotice({ failed }) {
  if (failed.length === 0) return null;

  return (
    <p className="notice">
      ⚠️ {failed.join(', ')} 정보를 지금 가져오지 못해 빠져 있습니다. 잠시 뒤 새로고침해 주세요.
    </p>
  );
}
