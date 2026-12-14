import { useState, useEffect } from 'react';
import { getMegaboxMovies } from '@/lib/megabox';
import { addMegabox } from '@/lib/merge';

// 서버가 메가박스를 못 받아 왔으면(failed에 '메가박스') 브라우저에서 직접 받아 와 합친다.
// 메가박스가 해외·클라우드 서버의 접속을 막아도 한국에 있는 사용자 브라우저는 받아 올 수 있다.
// 반환: { movies, megaboxStatus: 'done' | 'loading' | 'error' }
export function useMovies(serverMovies, failed) {
  const needMegabox = failed.includes('메가박스');
  const [megaboxMovies, setMegaboxMovies] = useState(null);
  const [megaboxStatus, setMegaboxStatus] = useState(needMegabox ? 'loading' : 'done');

  useEffect(() => {
    if (!needMegabox) return;

    let ignore = false; // 화면을 떠난 뒤 도착한 응답은 무시
    getMegaboxMovies()
      .then((list) => {
        if (ignore) return;
        setMegaboxMovies(list);
        setMegaboxStatus('done');
      })
      .catch(() => {
        if (!ignore) setMegaboxStatus('error');
      });

    return () => {
      ignore = true;
    };
  }, [needMegabox]);

  // 파생 데이터: 메가박스를 받아 왔으면 서버 목록에 합친다
  const movies = megaboxMovies ? addMegabox(serverMovies, megaboxMovies) : serverMovies;

  return { movies, megaboxStatus };
}
