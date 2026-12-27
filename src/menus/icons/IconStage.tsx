import type { ReactNode } from 'react';
import type { DemoProps } from '../../catalog';
import { Burger } from '../../demo/Burger';
import styles from './IconStage.module.css';

type Options = {
  bars?: number;
  named?: boolean;
  /** 線に添える中身 */
  extra?: ReactNode;
};

/** アイコンだけを台の中央に大きく置く実演を作る */
export function iconDemo(variant?: string, { bars, named, extra }: Options = {}) {
  return function IconDemo({ open, onToggle }: DemoProps) {
    return (
      <div className={styles.stage}>
        <Burger open={open} onToggle={onToggle} variant={variant} bars={bars} named={named} className={styles.big}>
          {extra}
        </Burger>
      </div>
    );
  };
}
