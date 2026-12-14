// 서버가 받지 못한 극장을 알려 주는 안내 문구
// 메가박스는 브라우저에서 다시 받아 오므로, 그 결과(megaboxStatus)에 따라 문구가 바뀐다
export default function FailedNotice({ failed, megaboxStatus }) {
  if (megaboxStatus === 'loading') {
    return <p className="notice">메가박스 정보를 불러오는 중...</p>;
  }

  // 메가박스는 브라우저에서도 실패했을 때만 남긴다
  const stillFailed = failed.filter((name) => name !== '메가박스' || megaboxStatus === 'error');
  if (stillFailed.length === 0) return null;

  return (
    <p className="notice">
      ⚠️ {stillFailed.join(', ')} 정보를 지금 가져오지 못해 빠져 있습니다. 잠시 뒤 새로고침해 주세요.
    </p>
  );
}
