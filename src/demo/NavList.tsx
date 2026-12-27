import type { CSSProperties, MouseEvent } from 'react';

/** 見本サイトのメニューの項目 */
export const NAV_ITEMS = ['ホーム', 'メニュー', 'お店をさがす', 'お知らせ', '採用情報', 'お問い合わせ'] as const;

type Props = {
  /** 項目を選んだとき。見本なので、ページは移らずメニューが閉じるだけ */
  onPick: () => void;
  items?: readonly string[];
};

/** 見本なので、リンクを押してもページは移らない */
export function stay(e: MouseEvent, then: () => void) {
  e.preventDefault();
  then();
}

/** メニューの項目の並び。--i に順番が入るので、CSS で1つずつ遅らせて出せる */
export function NavList({ onPick, items = NAV_ITEMS }: Props) {
  return (
    <ul data-part="list">
      {items.map((label, i) => (
        <li key={label} style={{ '--i': i } as CSSProperties}>
          <a href="#" onClick={(e) => stay(e, onPick)}>
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
