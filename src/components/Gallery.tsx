import { CATEGORIES, ENTRIES } from '../catalog';
import { GUIDE, ORIGIN } from '../guide';
import { setAutoplay, useAutoplay } from '../lib/autoplay';
import { follow } from '../lib/link';
import { pathFor } from '../lib/router';
import styles from './Gallery.module.css';
import { Preview } from './Preview';
import { SiteHeader } from './SiteHeader';

/** メニューの一覧。分類ごとに、小さな実演つきのカードを並べる */
export function Gallery() {
  const autoplay = useAutoplay();
  return (
    <div className={styles.page}>
      <SiteHeader>
        <button className={styles.pill} aria-pressed={autoplay} onClick={() => setAutoplay(!autoplay)}>
          {autoplay ? '動き オン' : '動き オフ'}
        </button>
      </SiteHeader>
      <p className={styles.lead}>
        いろいろなハンバーガーメニューを、動かしながら見比べられる図鑑です。全{ENTRIES.length}種類。
        気になるものを選ぶと、自分で開け閉めできます。
      </p>
      <p className={styles.origin}>{ORIGIN}</p>
      <nav className={styles.toc} aria-label="分類">
        {CATEGORIES.map((category) => (
          <a key={category.id} href={`#${category.id}`}>
            {category.name}
          </a>
        ))}
        <a href="#guide">作るときの要点</a>
      </nav>
      <main>
        {CATEGORIES.map((category) => (
          <section key={category.id} id={category.id} className={styles.section}>
            <h2 className={`display ${styles.heading}`}>{category.name}</h2>
            <p className={styles.sectionLead}>{category.lead}</p>
            <ul className={`${styles.grid} ${styles[category.frame]}`}>
              {ENTRIES.map((entry, i) =>
                entry.category !== category ? null : (
                  <li key={entry.menu.id} className={styles.card}>
                    <Preview entry={entry} index={i} />
                    {/* カード全体を押せるよう、リンクの ::after をカードいっぱいに広げている */}
                    <a
                      className={styles.name}
                      href={pathFor(entry.menu.id)}
                      onClick={(e) => follow(e, entry.menu.id)}
                    >
                      {entry.menu.name}
                    </a>
                    <span className={styles.summary}>{entry.menu.summary}</span>
                  </li>
                ),
              )}
            </ul>
          </section>
        ))}
        <section id="guide" className={styles.section}>
          <h2 className={`display ${styles.heading}`}>作るときの要点</h2>
          <p className={styles.sectionLead}>どの形を選んでも変わらない、使いやすさの土台。</p>
          <ol className={styles.guide}>
            {GUIDE.map((point) => (
              <li key={point.title}>
                <b>{point.title}</b>
                <p>{point.body}</p>
                <a href={point.source[1]} target="_blank" rel="noreferrer">
                  {point.source[0]}
                </a>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </div>
  );
}
