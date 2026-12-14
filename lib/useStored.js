import { useSyncExternalStore } from 'react';

// localStorage 값을 여러 컴포넌트·페이지가 함께 쓰기 위한 hook
//
// 왜 필요할까?
// Cache Components에서는 페이지를 옮겨도 이전 페이지를 지우지 않고 숨겨 둔다(Activity).
// 각 컴포넌트가 useState로 복사본을 따로 가지면, 상세 페이지에서 바꾼 값이
// 숨어 있던 메인 페이지의 복사본에는 반영되지 않는다.
// → 복사본을 두지 않고, 언제나 localStorage를 직접 읽는다(useSyncExternalStore).

const listeners = new Set(); // 값이 바뀌면 알려 줄 컴포넌트들
const cache = {}; // 키마다 { raw: 저장된 문자열, value: 읽은 값 } (같은 값이면 같은 객체를 돌려주기 위해)

function subscribe(listener) {
  listeners.add(listener);
  window.addEventListener('storage', listener); // 다른 탭에서 바꾼 경우
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', listener);
  };
}

function read(key, fallback) {
  const raw = localStorage.getItem(key);
  if (!cache[key] || cache[key].raw !== raw) {
    cache[key] = { raw, value: raw ? JSON.parse(raw) : fallback };
  }
  return cache[key].value;
}

// 사용법은 useState와 같다: const [value, setValue] = useStored(키, 기본값)
// 기본값은 컴포넌트 밖에서 만든 상수를 넘긴다 (렌더링마다 새 [] / {}를 만들지 않도록)
export function useStored(key, fallback) {
  const value = useSyncExternalStore(
    subscribe,
    () => read(key, fallback), // 브라우저: localStorage에서 읽기
    () => fallback // 서버: localStorage가 없으니 기본값
  );

  function setValue(next) {
    localStorage.setItem(key, JSON.stringify(next)); // 저장하고
    listeners.forEach((listener) => listener()); // 이 값을 쓰는 모든 컴포넌트에 알린다
  }

  return [value, setValue];
}
