import { useSyncExternalStore } from 'react';
import { prefersReducedMotion } from './motion';
import { load, save } from './storage';

const KEY = 'autoplay';
const listeners = new Set<() => void>();

/** 一覧のプレビューを自動で開閉するか。選んでいなければ、端末の「動きを減らす」に従う */
function read(): boolean {
  const saved = load(KEY);
  return typeof saved === 'boolean' ? saved : !prefersReducedMotion();
}

export function setAutoplay(on: boolean) {
  save(KEY, on);
  listeners.forEach((fn) => fn());
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export const useAutoplay = () => useSyncExternalStore(subscribe, read);
