import type { ReactNode } from 'react';
import styles from './Burger.module.css';

type Props = {
  open: boolean;
  onToggle: () => void;
  /** 開閉する部分の id */
  controls?: string;
  /** 線の動き方。Burger.module.css か、各分類の CSS のクラス */
  variant?: string;
  className?: string;
  /** 線の数。ふつうは3本 */
  bars?: number;
  /** 見える文字を名前にするときは false。aria-label を付けない */
  named?: boolean;
  /** 線の横や下に添える文字など */
  children?: ReactNode;
};

/**
 * 三本線のボタン。名前は開閉で変えず、開いているかは aria-expanded で伝える。
 * 線は i 要素で、分類ごとの CSS から `.クラス i:nth-child(n)` で動かす
 */
export function Burger({ open, onToggle, controls, variant = styles.cross, className, bars = 3, named = true, children }: Props) {
  return (
    <button
      type="button"
      className={[styles.burger, variant, className].filter(Boolean).join(' ')}
      aria-label={named ? 'メニュー' : undefined}
      aria-expanded={open}
      aria-controls={controls}
      data-menu-trigger
      onClick={onToggle}
    >
      {bars > 0 && (
        <span data-bars aria-hidden="true">
          {Array.from({ length: bars }, (_, i) => (
            <i key={i} />
          ))}
        </span>
      )}
      {children}
    </button>
  );
}
