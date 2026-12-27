import { useEffect, useId, useRef, type ReactNode } from 'react';
import type { DemoProps } from '../catalog';
import { Burger } from './Burger';
import { MockPage } from './MockPage';
import { NavList } from './NavList';
import styles from './SiteDemo.module.css';

type Props = DemoProps & {
  /** メニューの出し方。分類ごとの CSS のクラス */
  variant: string;
  /** 三本線を置く側 */
  burgerSide?: 'left' | 'right';
  /** 三本線の動き方 */
  icon?: string;
  /**
   * ヘッダーを使えるままにするか。ヘッダーの下に開く形では、三本線がそのまま閉じるボタンになる。
   * 付けないときは、開いている間ページ全体を操作できなくし、フォーカスをメニューの中へ移す
   */
  keepHeader?: boolean;
  /** メニューの中に閉じるボタンを置くか */
  closeButton?: boolean;
  /** 三本線の代わりにヘッダーへ置くもの。メニューの id を受け取る。null なら何も置かない */
  trigger?: ((controls: string) => ReactNode) | null;
  /** 画面のいちばん手前に足すもの（下のタブバーや、浮かせたボタン）。メニューの id を受け取る */
  extra?: (controls: string) => ReactNode;
  /** 閉じていてもメニューを使えるままにするか。細い帯として出しっぱなしにする形で使う */
  alwaysOn?: boolean;
  /** メニューの中身。省くと、項目の並びだけになる */
  children?: ReactNode;
  /** ページの本文。省くと、見本の本文になる */
  page?: ReactNode;
};

/**
 * 見本サイトにメニューを付けた実演の土台。
 * 部品には data-part（page / bar / content / scrim / panel / list / close）が付いていて、
 * 分類ごとの CSS から `.クラス [data-part='panel']` のように動きを付ける。開いている間は data-open が付く
 */
export function SiteDemo({
  open,
  onToggle,
  onClose,
  preview,
  variant,
  burgerSide = 'right',
  icon,
  keepHeader = false,
  closeButton = false,
  trigger,
  extra,
  alwaysOn = false,
  children,
  page,
}: Props) {
  const id = useId();
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open || preview || keepHeader) return;
    panelRef.current?.querySelector<HTMLElement>('a, button')?.focus({ preventScroll: true });
  }, [open, preview, keepHeader]);

  return (
    <div className={`${styles.site} ${variant}`} data-open={open || undefined} data-burger={burgerSide}>
      <div data-part="page" inert={open && !keepHeader}>
        <header data-part="bar">
          <b data-part="brand">BUNS</b>
          {trigger === undefined ? (
            <Burger open={open} onToggle={onToggle} controls={id} variant={icon} />
          ) : (
            trigger?.(id)
          )}
        </header>
        <div data-part="content" inert={open}>
          {page ?? <MockPage />}
        </div>
      </div>
      <div data-part="scrim" onClick={onClose} />
      <nav ref={panelRef} id={id} data-part="panel" aria-label="メニュー" inert={!open && !alwaysOn}>
        {closeButton && (
          <button type="button" data-part="close" aria-label="メニューを閉じる" onClick={onClose}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        )}
        {children ?? <NavList onPick={onClose} />}
      </nav>
      {extra?.(id)}
    </div>
  );
}
