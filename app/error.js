'use client';

export default function Error({ error, retry }) {
  return (
    <main>
      <h1>⚠️ 영화 정보를 가져오지 못했습니다</h1>
      <p className="lead">극장 사이트가 응답하지 않거나 데이터 형식이 바뀌었을 수 있습니다.</p>
      {error instanceof Error && <p className="meta">{error.message}</p>}
      <button className="primary-btn" onClick={() => retry()}>다시 시도</button>
    </main>
  );
}
