import styles from './MockPage.module.css';

/** 見本サイトの本文。飾りなので、読み上げには出さない */
export function MockPage() {
  return (
    <div className={styles.mock} aria-hidden="true">
      <div className={styles.hero}>
        <b>
          できたてを、
          <br />
          どうぞ。
        </b>
      </div>
      <div className={styles.lines}>
        <i />
        <i />
        <i />
      </div>
      <div className={styles.cards}>
        <span />
        <span />
      </div>
      <div className={styles.lines}>
        <i />
        <i />
      </div>
    </div>
  );
}
