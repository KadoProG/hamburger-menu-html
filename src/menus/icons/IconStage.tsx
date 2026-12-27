import type { ReactNode } from 'react';
import type { DemoProps } from '../../catalog';
import { Burger } from '../../demo/Burger';
import styles from './IconStage.module.css';

type Options = {
  bars?: number;
  /** 線に添える中身。開閉の状態を受け取る */
  extra?: (open: boolean) => ReactNode;
};

/** アイコンだけを台の中央に大きく置く実演を作る */
export function iconDemo(variant?: string, { bars, extra }: Options = {}) {
  return function IconDemo({ open, onToggle }: DemoProps) {
    return (
      <div className={styles.stage}>
        <Burger open={open} onToggle={onToggle} variant={variant} bars={bars} className={styles.big}>
          {extra?.(open)}
        </Burger>
      </div>
    );
  };
}
