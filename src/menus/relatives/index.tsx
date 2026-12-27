import { useState, type CSSProperties, type ReactNode } from 'react';
import type { DemoProps, MenuDef } from '../../catalog';
import { Burger } from '../../demo/Burger';
import { NavList, stay } from '../../demo/NavList';
import { SiteDemo } from '../../demo/SiteDemo';
import styles from './relatives.module.css';

type Shape = 'kebab' | 'meatballs' | 'bento' | 'doner';
const COUNT: Record<Shape, number> = { kebab: 3, meatballs: 3, bento: 9, doner: 3 };

/** 点や線で描いたアイコンのボタンを、ヘッダーに置く形で返す */
const dots = (shape: Shape, label: string, { open, onToggle }: DemoProps) =>
  function DotsTrigger(controls: string) {
    return (
      <button
        type="button"
        className={styles.dots}
        aria-label={label}
        aria-expanded={open}
        aria-controls={controls}
        data-menu-trigger
        onClick={onToggle}
      >
        <span data-shape={shape} aria-hidden="true">
          {Array.from({ length: COUNT[shape] }, (_, i) => (
            <i key={i} />
          ))}
        </span>
      </button>
    );
  };

const Link = ({ onPick, className, children }: { onPick: () => void; className?: string; children: ReactNode }) => (
  <a href="#" className={className} onClick={(e) => stay(e, onPick)}>
    {children}
  </a>
);

/** 縦三点から、操作の一覧を吹き出しで開く */
function KebabDemo(props: DemoProps) {
  return (
    <SiteDemo {...props} variant={styles.pop} keepHeader trigger={dots('kebab', 'その他の操作', props)}>
      <NavList onPick={props.onClose} items={['共有する', 'お気に入りに追加', '設定', 'ヘルプ']} />
    </SiteDemo>
  );
}

/** 横三点から、下に操作のシートを開く */
function MeatballsDemo(props: DemoProps) {
  return (
    <SiteDemo {...props} variant={styles.sheet} keepHeader trigger={dots('meatballs', 'その他の操作', props)}>
      <ul data-part="list">
        {['共有する', 'リンクをコピー', '名前を変える'].map((label) => (
          <li key={label}>
            <Link onPick={props.onClose}>{label}</Link>
          </li>
        ))}
        <li>
          <Link onPick={props.onClose} className={styles.danger}>
            削除する
          </Link>
        </li>
      </ul>
      <button type="button" className={styles.cancel} onClick={props.onClose}>
        キャンセル
      </button>
    </SiteDemo>
  );
}

const APPS: readonly (readonly [string, string, string])[] = [
  ['🍔', '注文', '#ffd9a8'],
  ['📍', 'お店', '#cfe6bd'],
  ['🎟️', 'クーポン', '#ffc9bf'],
  ['🛵', '配達', '#cfe0f5'],
  ['🎁', 'ギフト', '#f3d1ec'],
  ['⭐', 'ポイント', '#ffe9a3'],
];

/** 3×3 の点から、サービスの一覧を開く */
function BentoDemo(props: DemoProps) {
  return (
    <SiteDemo
      {...props}
      variant={`${styles.pop} ${styles.wide}`}
      keepHeader
      trigger={dots('bento', 'サービスの一覧', props)}
    >
      <ul className={styles.apps}>
        {APPS.map(([icon, label, color]) => (
          <li key={label}>
            <Link onPick={props.onClose}>
              <span style={{ '--c': color } as CSSProperties} aria-hidden="true">
                {icon}
              </span>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </SiteDemo>
  );
}

const FILTERS = ['バーガー', 'サイド', 'ドリンク', 'デザート', '期間限定', 'セット'];

/** 下ほど短い3本線から、絞り込みのシートを開く */
function DonerDemo(props: DemoProps) {
  const [picked, setPicked] = useState<readonly string[]>(['バーガー', '期間限定']);
  const toggle = (label: string) =>
    setPicked(picked.includes(label) ? picked.filter((item) => item !== label) : [...picked, label]);
  return (
    <SiteDemo {...props} variant={styles.sheet} keepHeader trigger={dots('doner', '絞り込み', props)}>
      <p className={styles.title}>絞り込み</p>
      <div className={styles.chips}>
        {FILTERS.map((label) => (
          <button key={label} type="button" aria-pressed={picked.includes(label)} onClick={() => toggle(label)}>
            {label}
          </button>
        ))}
      </div>
      <button type="button" className={`${styles.cancel} ${styles.apply}`} onClick={props.onClose}>
        {picked.length}件の条件で見る
      </button>
    </SiteDemo>
  );
}

const TABS: readonly (readonly [string, string])[] = [
  ['🏠', 'ホーム'],
  ['🍔', 'メニュー'],
  ['📍', 'お店'],
];

/** 下のタブバー。よく使う3つは出しておき、残りを「その他」の三本線にまとめる */
function TabBarDemo(props: DemoProps) {
  const { open, onToggle, onClose } = props;
  return (
    <SiteDemo
      {...props}
      variant={`${styles.sheet} ${styles.tabs}`}
      keepHeader
      trigger={null}
      extra={(controls) => (
        <div className={styles.tabbar}>
          {TABS.map(([icon, label], i) => (
            <a key={label} href="#" aria-current={i === 0 ? 'page' : undefined} onClick={(e) => stay(e, onClose)}>
              <span aria-hidden="true">{icon}</span>
              <small>{label}</small>
            </a>
          ))}
          <Burger open={open} onToggle={onToggle} controls={controls} named={false} className={styles.more}>
            <small>その他</small>
          </Burger>
        </div>
      )}
    >
      <NavList onPick={onClose} items={['お知らせ', 'クーポン', '採用情報', 'お問い合わせ', '設定']} />
    </SiteDemo>
  );
}

const ACTIONS: readonly (readonly [string, string])[] = [
  ['🍔', '注文する'],
  ['📍', 'お店をさがす'],
  ['🎟️', 'クーポン'],
  ['✉️', 'お問い合わせ'],
];

/** 右下に浮かせたボタン。＋ が回って × になる */
const fab = ({ open, onToggle }: DemoProps) =>
  function Fab(controls: string) {
    return <Burger open={open} onToggle={onToggle} controls={controls} bars={2} variant="" className={styles.fab} />;
  };

/** 浮かせたボタンのまわりに、放射状に開く */
function RadialDemo(props: DemoProps) {
  return (
    <SiteDemo {...props} variant={styles.radial} keepHeader trigger={null} extra={fab(props)}>
      <ul className={styles.fan}>
        {ACTIONS.map(([icon, label], i) => (
          <li key={label} style={{ '--i': i } as CSSProperties}>
            <a href="#" className={styles.round} aria-label={label} onClick={(e) => stay(e, props.onClose)}>
              <span aria-hidden="true">{icon}</span>
            </a>
          </li>
        ))}
      </ul>
    </SiteDemo>
  );
}

/** 浮かせたボタンの上へ、名前の札と一緒に縦に積む */
function DialDemo(props: DemoProps) {
  return (
    <SiteDemo {...props} variant={styles.dial} keepHeader trigger={null} extra={fab(props)}>
      <ul className={styles.stack}>
        {ACTIONS.map(([icon, label], i) => (
          <li key={label} style={{ '--i': i } as CSSProperties}>
            <a href="#" onClick={(e) => stay(e, props.onClose)}>
              <b>{label}</b>
              <span className={styles.round} aria-hidden="true">
                <span>{icon}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </SiteDemo>
  );
}

/** 入るだけ横に並べ、入りきらない分だけ「もっと」に隠す */
function PriorityDemo(props: DemoProps) {
  const { open, onToggle, onClose } = props;
  return (
    <SiteDemo
      {...props}
      variant={`${styles.pop} ${styles.prio}`}
      keepHeader
      trigger={(controls) => (
        <>
          {['ホーム', 'メニュー', 'お店'].map((label, i) => (
            <a
              key={label}
              href="#"
              className={styles.inline}
              aria-current={i === 0 ? 'page' : undefined}
              onClick={(e) => stay(e, onClose)}
            >
              {label}
            </a>
          ))}
          <button
            type="button"
            className={`${styles.inline} ${styles.moreText}`}
            aria-expanded={open}
            aria-controls={controls}
            data-menu-trigger
            onClick={onToggle}
          >
            もっと
          </button>
        </>
      )}
    >
      <NavList onPick={onClose} items={['お知らせ', 'クーポン', '採用情報', 'お問い合わせ']} />
    </SiteDemo>
  );
}

const RAIL: readonly (readonly [string, string])[] = [
  ['🏠', 'ホーム'],
  ['🍔', 'メニュー'],
  ['📍', 'お店をさがす'],
  ['🎟️', 'クーポン'],
  ['⚙️', '設定'],
];

/** 絵だけの細い帯を出しっぱなしにして、三本線で名前の分だけ広げる */
function RailDemo(props: DemoProps) {
  const { open, onToggle, onClose } = props;
  return (
    <SiteDemo {...props} variant={styles.rail} keepHeader trigger={null} alwaysOn>
      <Burger open={open} onToggle={onToggle} className={styles.railBurger} />
      <ul className={styles.railList}>
        {RAIL.map(([icon, label], i) => (
          <li key={label}>
            <a href="#" aria-current={i === 0 ? 'page' : undefined} onClick={(e) => stay(e, onClose)}>
              <span aria-hidden="true">{icon}</span>
              <b>{label}</b>
            </a>
          </li>
        ))}
      </ul>
    </SiteDemo>
  );
}

export const RELATIVE_MENUS: readonly MenuDef[] = [
  {
    id: 'kebab',
    name: 'ケバブ（縦三点）',
    alias: 'Kebab / More / Overflow menu',
    summary: '縦に並んだ3つの点。その場の「その他の操作」を開く。',
    how: '点を縦に3つ並べたボタンから、吹き出しを開く。中身はページの移動先ではなく、いま見ているものへの操作。',
    seen: 'Android アプリの右上（Material Design では More / Overflow と呼ぶ）、Chrome のメニュー、一覧の各行の端。',
    good: ['使う頻度の低い操作を、場所を取らずにまとめられる'],
    care: [
      '三本線は「行き先」、三点は「操作」。役割を混ぜない',
      '大事な操作を隠さない。よく使うものは外に出す',
    ],
    Demo: KebabDemo,
  },
  {
    id: 'meatballs',
    name: 'ミートボール（横三点）',
    alias: 'Meatballs / Ellipsis',
    summary: '横に並んだ3つの点。役割はケバブと同じ。',
    how: '点を横に3つ並べたボタン。ここでは下から操作のシートを出し、取り消しのボタンを添えている。',
    seen: 'iOS のアプリ、Microsoft の製品、カードや表の行の端。「…」は「続きがある」という意味にもなじむ。',
    good: ['横長の行やカードに、収まりよく置ける'],
    care: ['「削除」のように取り返しのつかない操作は、色を変えて離して置く'],
    Demo: MeatballsDemo,
  },
  {
    id: 'bento',
    name: 'ベントー（9つの点）',
    alias: 'Bento / Waffle / App launcher',
    summary: '3×3 の点。別のサービスやアプリへ切り替える。',
    how: '点を 3×3 に並べたボタンから、絵つきのタイルを並べた吹き出しを開く。',
    seen: 'Google のアプリ一覧、Microsoft 365 のアプリ起動ツール。四角で描く形はワッフルとも呼ぶ。',
    good: ['複数のサービスを持つ会社で、行き来の入口をそろえられる'],
    care: ['サイトの中の移動には使わない。「別のサービスへ行く」ための印として使い分ける'],
    Demo: BentoDemo,
  },
  {
    id: 'doner',
    name: 'ドネル（絞り込み）',
    alias: 'Döner / Filter',
    summary: '下ほど短い3本線。一覧の絞り込みを開く。',
    how: '下に向かって短くなる3本線のボタンから、条件を選ぶシートを開く。選んだ数をボタンに出すと、結果の見当が付く。',
    seen: '商品一覧や検索結果の「絞り込み」「並べ替え」。',
    good: ['漏斗（じょうご）の形で、「絞る」ことが伝わる'],
    care: [
      '三本線と似ているので、メニューと間違えられやすい。「絞り込み」と文字を添える',
      '長さ違いの三本線をメニューに使っているサイトでは、特に紛らわしい',
    ],
    Demo: DonerDemo,
  },
  {
    id: 'tab-bar',
    name: 'タブバーと「その他」',
    alias: 'Tab bar + More',
    summary: 'よく使う行き先は下に出しておき、残りだけを三本線に。',
    how: '画面の下に4つのタブを並べ、最後の1つを「その他」にして三本線を置く。残りの項目は、タブバーの上にシートで出す。',
    seen: 'iOS・Android のアプリ、アプリに近づけたスマホ向けサイト。',
    good: [
      '大事な行き先がいつも見えている。NN/g の調査では、隠したナビゲーションは見えているものより使われにくかった',
      '親指の届く場所にある',
    ],
    care: [
      '出しておけるのは3〜5個まで（Android の設計の手引き）。どれを出すかは、使われ方を見て決める',
      '「その他」に入れた行き先は気づかれにくい',
    ],
    Demo: TabBarDemo,
  },
  {
    id: 'priority-plus',
    name: '入りきらない分だけ隠す',
    alias: 'Priority+',
    summary: '入るだけ横に並べて、あふれた分を「もっと」にまとめる。',
    how: '幅に入る項目はそのまま見せ、入りきらない項目だけを「もっと」の吹き出しに移す。実際のサイトでは、幅を測って出し分ける。',
    seen: 'ニュースサイトや、項目に優先順位を付けられるサイト。Michael Scharnagl が名前を付けた。CSS-Tricks は The Guardian と AWS を例に挙げている。',
    good: ['画面が広いほど多く見せられ、全部を隠してしまわない'],
    care: ['何が隠れるかが幅によって変わる。大事な項目から順に並べる'],
    Demo: PriorityDemo,
  },
  {
    id: 'fab-radial',
    name: '放射状に開く',
    alias: 'Radial / Circular menu',
    summary: '浮かせたボタンのまわりに、項目が扇のように広がる。',
    how: '項目をボタンと同じ場所に重ねておき、角度（--i × 30°）から cos() と sin() で行き先を決めて translate で飛ばす。',
    seen: 'ゲームやお絵かきのアプリの道具選び。Codrops に、CSS の変形だけで扇形に並べる作り方の記事（2013年）がある。',
    good: ['どの項目も、ボタンから同じ距離にある。指をあまり動かさずに選べる'],
    care: [
      '置けるのは4〜5個まで。名前を出しにくいので、絵だけで伝わる項目に限る',
      '絵だけのボタンには、aria-label で名前を付ける',
    ],
    Demo: RadialDemo,
  },
  {
    id: 'fab-dial',
    name: '縦に積み上がる',
    alias: 'Speed dial',
    summary: '浮かせたボタンの上へ、名前の札と一緒に並ぶ。',
    how: '項目を下から順に積み、1つずつ遅らせて出す。絵の横に名前の札を付ける。',
    seen: 'Material Design 系の部品にある Speed dial。「新しく作る」ものを選ぶ場面に多い。',
    good: ['放射状と違って、名前を添えられる'],
    care: ['浮かせたボタンは、本文の一部を隠す。下の端に余白を足しておく'],
    Demo: DialDemo,
  },
  {
    id: 'rail',
    name: 'レールが広がる',
    alias: 'Navigation rail / Mini drawer',
    summary: '絵だけの細い帯が、三本線で名前の分だけ広がる。',
    how: '絵だけの帯を出しっぱなしにしておき、開くと width を広げて名前を見せる。閉じていても項目は押せる。',
    seen: 'タブレットやパソコンの画面。Material Design の Navigation rail、MUI の Mini variant drawer。',
    good: ['閉じていても行き先が見え、1回で移れる', '広い画面と狭い画面で、同じ部品を使い回せる'],
    care: ['スマホの幅では、帯のぶん本文が狭くなる。タブレット以上の幅で使う'],
    Demo: RailDemo,
  },
];
