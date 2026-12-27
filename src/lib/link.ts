import type { MouseEvent } from 'react';
import { router } from './router';

/** ふつうのクリックはページを読み込み直さずに移り、新しいタブで開く操作はブラウザに任せる */
export function follow(e: MouseEvent, id: string | null) {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  router.navigate(id);
  window.scrollTo(0, 0);
}
