import { useCallback, useEffect, useRef, useState } from 'react';
import { ENTRIES } from '../catalog';
import { follow } from '../lib/link';
import { pathFor } from '../lib/router';
import styles from './Detail.module.css';
import { Frame } from './Frame';
import { SiteHeader } from './SiteHeader';

type Props = {
  /** ENTRIES の中での位置 */
  index: number;
};

/** メニュー1種類の画面。左で実際に開け閉めでき、右に説明が並ぶ */
export function Detail({ index }: Props) {
  const { menu, category } = ENTRIES[index];
  const [open, setOpen] = useState(false);
  const demoRef = useRef<HTMLDivElement>(null);

  // 閉じた直後は、開くボタンのあるページがまだ inert で、フォーカスを受け取れない。
  // そこで印だけ付けておき、閉じた状態が画面に反映されてから戻す
  const refocus = useRef(false);

  /** 閉じて、開くボタンへフォーカスを戻す */
  const close = useCallback(() => {
    refocus.current = true;
    setOpen(false);
  }, []);

  useEffect(() => {
    if (open || !refocus.current) return;
    refocus.current = false;
    demoRef.current?.querySelector<HTMLElement>('[data-menu-trigger]')?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, close]);

  const prev = ENTRIES[index - 1]?.menu;
  const next = ENTRIES[index + 1]?.menu;

  return (
    <div className={styles.page}>
      <SiteHeader linkToList />
      <main className={styles.main}>
        <div className={`${styles.demo} ${styles[category.frame]}`}>
          <div ref={demoRef}>
            <Frame kind={category.frame}>
              <menu.Demo open={open} onToggle={() => setOpen(!open)} onClose={close} preview={false} />
            </Frame>
          </div>
          <p className={styles.tip}>ボタンを押すと開きます。Esc キーでも閉じられます。</p>
        </div>
        <article className={styles.text}>
          <p className={styles.category}>{category.name}</p>
          <h2 className={`display ${styles.name}`}>{menu.name}</h2>
          {menu.alias && <p className={styles.alias}>{menu.alias}</p>}
          <p className={styles.summary}>{menu.summary}</p>
          <h3>しくみ</h3>
          <p>{menu.how}</p>
          <h3>よく見かける場所</h3>
          <p>{menu.seen}</p>
          <h3>向いている場面</h3>
          <ul>
            {menu.good.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <h3>気をつけること</h3>
          <ul>
            {menu.care.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </article>
      </main>
      <nav className={styles.pager} aria-label="前後のメニュー">
        {prev ? (
          <a href={pathFor(prev.id)} onClick={(e) => follow(e, prev.id)}>
            <small>前へ</small>
            {prev.name}
          </a>
        ) : (
          <span />
        )}
        {next && (
          <a className={styles.next} href={pathFor(next.id)} onClick={(e) => follow(e, next.id)}>
            <small>次へ</small>
            {next.name}
          </a>
        )}
      </nav>
    </div>
  );
}
