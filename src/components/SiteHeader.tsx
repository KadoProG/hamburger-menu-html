import type { ReactNode } from 'react';
import { follow } from '../lib/link';
import { pathFor } from '../lib/router';
import styles from './SiteHeader.module.css';

type Props = {
  /** 見出しを、一覧へ戻るリンクにするか */
  linkToList?: boolean;
  children?: ReactNode;
};

export function SiteHeader({ linkToList, children }: Props) {
  return (
    <header className={styles.header}>
      <h1 className={`display ${styles.title}`}>
        {linkToList ? (
          <a className={styles.back} href={pathFor(null)} onClick={(e) => follow(e, null)} aria-label="一覧へ戻る">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 4 7 12l8 8" />
            </svg>
            ハンバーガーメニュー図鑑
          </a>
        ) : (
          'ハンバーガーメニュー図鑑'
        )}
      </h1>
      {children}
    </header>
  );
}
