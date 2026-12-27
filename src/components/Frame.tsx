import type { ReactNode } from 'react';
import styles from './Frame.module.css';

type Props = {
  kind: 'phone' | 'stage';
  children: ReactNode;
};

/** 実演の枠。中の 1em は枠の幅の 1/20 になり、枠の大きさに合わせて中身ごと伸び縮みする */
export function Frame({ kind, children }: Props) {
  return (
    <div className={`${styles.frame} ${styles[kind]}`}>
      <div className={styles.body}>{children}</div>
    </div>
  );
}
