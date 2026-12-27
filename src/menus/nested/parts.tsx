import { useId, useState, type CSSProperties } from 'react';
import { stay } from '../../demo/NavList';
import styles from './nested.module.css';

type Node = { label: string; children?: readonly string[] };

/** 2段になっている見本の項目 */
const TREE: readonly Node[] = [
  { label: 'メニュー', children: ['バーガー', 'サイド', 'ドリンク', 'デザート'] },
  { label: 'お店をさがす', children: ['現在地から', 'エリアから', '駅から'] },
  { label: '会社情報', children: ['会社概要', '採用情報', 'ニュース'] },
  { label: 'お問い合わせ' },
];

type NavProps = { onPick: () => void };

const Leaf = ({ label, onPick }: NavProps & { label: string }) => (
  <a href="#" onClick={(e) => stay(e, onPick)}>
    {label}
  </a>
);

/** アコーディオン。見出しを押すと、その下に2段目が開く。開くのは1つだけ */
export function AccordionNav({ onPick }: NavProps) {
  const id = useId();
  const [expanded, setExpanded] = useState<number | null>(0);
  return (
    <ul data-part="list">
      {TREE.map((node, i) => (
        <li key={node.label}>
          {node.children ? (
            <>
              <button
                type="button"
                aria-expanded={expanded === i}
                aria-controls={`${id}-${i}`}
                onClick={() => setExpanded(expanded === i ? null : i)}
              >
                {node.label}
                <span className={styles.sign} aria-hidden="true" />
              </button>
              <div id={`${id}-${i}`} className={styles.sub} inert={expanded !== i}>
                <ul>
                  {node.children.map((label) => (
                    <li key={label}>
                      <Leaf label={label} onPick={onPick} />
                    </li>
                  ))}
                </ul>
              </div>
            </>
          ) : (
            <Leaf label={node.label} onPick={onPick} />
          )}
        </li>
      ))}
    </ul>
  );
}

/** ドリルダウン。項目を押すと、2段目の一覧が横から入ってくる。「戻る」で1段目へ */
export function DrillNav({ onPick, preview }: NavProps & { preview: boolean }) {
  // 戻る動きの間も2段目の中身を残すため、どれを開いたかと、開いているかを別に持つ
  const [index, setIndex] = useState(0);
  const [deep, setDeep] = useState(false);
  const node = TREE[index];
  return (
    <div className={styles.track} data-deep={deep || undefined} data-preview={preview || undefined}>
      <ul data-part="list" inert={deep}>
        {TREE.map((item, i) => (
          <li key={item.label}>
            {item.children ? (
              <button
                type="button"
                onClick={() => {
                  setIndex(i);
                  setDeep(true);
                }}
              >
                {item.label}
                <span className={styles.chevron} aria-hidden="true" />
              </button>
            ) : (
              <Leaf label={item.label} onPick={onPick} />
            )}
          </li>
        ))}
      </ul>
      <div inert={!deep}>
        <button type="button" className={styles.back} onClick={() => setDeep(false)}>
          <span className={styles.chevron} aria-hidden="true" />
          {node.label}
        </button>
        <ul data-part="list">
          {node.children?.map((label) => (
            <li key={label}>
              <Leaf label={label} onPick={onPick} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const CATEGORIES: readonly Required<Node>[] = [
  { label: 'バーガー', children: ['クラシック', 'チーズ', 'ダブル', 'フィッシュ', 'ベジ'] },
  { label: 'サイド', children: ['ポテト', 'オニオンリング', 'サラダ'] },
  { label: 'ドリンク', children: ['コーラ', 'コーヒー', '紅茶', 'シェイク'] },
  { label: 'デザート', children: ['アップルパイ', 'ソフトクリーム'] },
];

/** 2列。左で分類を選ぶと、右の項目が入れ替わる */
export function TwoPaneNav({ onPick }: NavProps) {
  const id = useId();
  const [selected, setSelected] = useState(0);
  return (
    <div className={styles.panes}>
      <div className={styles.tabs} role="tablist" aria-orientation="vertical" aria-label="分類">
        {CATEGORIES.map((category, i) => (
          <button
            key={category.label}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={selected === i}
            aria-controls={`${id}-panel`}
            onClick={() => setSelected(i)}
          >
            {category.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${selected}`}>
        <ul data-part="list">
          {CATEGORIES[selected].children.map((label) => (
            <li key={label}>
              <Leaf label={label} onPick={onPick} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** 全部入り。検索、項目、目立たせたいボタン、言語の切り替え、SNS までを1枚に収める */
export function AllInOneNav({ onPick }: NavProps) {
  const [lang, setLang] = useState('日本語');
  return (
    <>
      <input className={styles.search} type="search" placeholder="メニューをさがす" aria-label="サイト内をさがす" />
      <ul data-part="list">
        {['メニュー', 'お店をさがす', 'お知らせ', '採用情報'].map((label) => (
          <li key={label}>
            <Leaf label={label} onPick={onPick} />
          </li>
        ))}
      </ul>
      <div className={styles.cta}>
        <a href="#" onClick={(e) => stay(e, onPick)}>
          注文する
        </a>
        <a href="#" onClick={(e) => stay(e, onPick)}>
          ログイン
        </a>
      </div>
      <div className={styles.foot}>
        <div className={styles.lang} role="group" aria-label="言語">
          {['日本語', 'EN'].map((label) => (
            <button key={label} type="button" aria-pressed={lang === label} onClick={() => setLang(label)}>
              {label}
            </button>
          ))}
        </div>
        <div className={styles.sns} aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
      </div>
    </>
  );
}

const TILES: readonly (readonly [string, string])[] = [
  ['🍔', 'メニュー'],
  ['📍', 'お店'],
  ['🎟️', 'クーポン'],
  ['🛵', 'デリバリー'],
  ['📱', 'アプリ'],
  ['🎁', 'ギフト'],
  ['📰', 'お知らせ'],
  ['💼', '採用'],
  ['✉️', 'お問い合わせ'],
];

/** アイコンのグリッド。項目を絵と短い名前のタイルにして、3列に並べる */
export function TileNav({ onPick }: NavProps) {
  return (
    <ul className={styles.tiles}>
      {TILES.map(([icon, label], i) => (
        <li key={label} style={{ '--i': i } as CSSProperties}>
          <a href="#" onClick={(e) => stay(e, onPick)}>
            <span aria-hidden="true">{icon}</span>
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
