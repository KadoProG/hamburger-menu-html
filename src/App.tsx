import { useEffect } from 'react';
import { ENTRIES } from './catalog';
import { Detail } from './components/Detail';
import { Gallery } from './components/Gallery';
import { router, useRoute } from './lib/router';

const SITE_NAME = 'ハンバーガーメニュー図鑑';

export function App() {
  const routeId = useRoute();
  const index = routeId === null ? -1 : ENTRIES.findIndex((entry) => entry.menu.id === routeId);

  useEffect(() => {
    // 知らない id は一覧へ戻す
    if (routeId !== null && index < 0) router.navigate(null, { replace: true });
  }, [routeId, index]);

  useEffect(() => {
    document.title = index < 0 ? SITE_NAME : `${ENTRIES[index].menu.name} | ${SITE_NAME}`;
  }, [index]);

  // key を付けて、別のメニューへ移ったら開閉の状態を作り直す
  return index < 0 ? <Gallery /> : <Detail key={ENTRIES[index].menu.id} index={index} />;
}
