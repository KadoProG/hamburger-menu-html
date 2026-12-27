import type { ReactNode } from 'react';
import type { DemoProps, MenuDef } from '../../catalog';
import { SiteDemo } from '../../demo/SiteDemo';
import styles from './nested.module.css';
import { AccordionNav, AllInOneNav, DrillNav, TileNav, TwoPaneNav } from './parts';

/** 右から出る幅いっぱいの引き出しに、指定の中身を入れた実演を作る */
const demo = (content: (props: DemoProps) => ReactNode) =>
  function NestedDemo(props: DemoProps) {
    return (
      <SiteDemo {...props} variant={styles.sheet} closeButton>
        {content(props)}
      </SiteDemo>
    );
  };

export const NESTED_MENUS: readonly MenuDef[] = [
  {
    id: 'accordion',
    name: 'アコーディオン',
    alias: 'Accordion',
    summary: '見出しを押すと、その下に2段目の項目が開く。',
    how: '見出しをボタンにして aria-expanded を付ける。2段目は高さが分からないので、grid-template-rows を 0fr から 1fr へ動かして開閉する。',
    seen: '企業サイト、大学、自治体など、ページの多いサイトのスマホ表示の定番。',
    good: [
      '全体の構成を保ったまま、必要なところだけ開ける',
      '2段までなら、いちばん迷いにくい。NN/g は、2段目の項目が6個より少ないときに向くとしている',
    ],
    care: [
      '見出し自体もページを持つなら、見出しのリンクと開閉のボタンを分ける',
      '3段以上に深くすると、字下げで読みにくくなる',
    ],
    Demo: demo(({ onClose }) => <AccordionNav onPick={onClose} />),
  },
  {
    id: 'drilldown',
    name: 'ドリルダウン',
    alias: 'Drill-down / Multi-level push',
    summary: '項目を押すと、次の階層が横から入ってくる。',
    how: '1段目と2段目を横に並べ、まとめて translate: -100% でずらす。2段目のいちばん上に、いまの見出しを兼ねた「戻る」を置く。',
    seen: '階層の深い EC サイトなど。Codrops の Multi-Level Menu（2015年）がこの形で、Multi-Level Push Menu（2013年）は親の階層を端に少し残す。',
    good: ['何段あっても、1画面には1階層だけなので読みやすい', '項目の多い EC サイトに向く'],
    care: [
      '全体が見渡せない。いまどの階層にいるかを、見出しで示す',
      'メニューの中の「戻る」は、ブラウザの「戻る」と取り違えられやすい。NN/g は、1〜2段の浅い階層のほかでは勧めていない',
      '階層を移ったら、フォーカスも新しい一覧の先頭へ移す',
    ],
    Demo: demo(({ onClose, preview }) => <DrillNav onPick={onClose} preview={preview} />),
  },
  {
    id: 'two-pane',
    name: '2列（分類と項目）',
    alias: 'Two-pane / Master-detail',
    summary: '左で分類を選ぶと、右の項目が入れ替わる。',
    how: '左の列をタブ（role="tablist"、縦向き）にして、右の列をその中身にする。画面の移動がないので、分類を次々に見比べられる。',
    seen: 'ファッションや家電の EC サイト、フードデリバリーのアプリ。',
    good: ['分類と項目を同時に見られる', '押す回数が少なく、行き来が速い'],
    care: ['幅を2つに割るので、長い名前は入らない。分類の名前は短くする'],
    Demo: demo(({ onClose }) => <TwoPaneNav onPick={onClose} />),
  },
  {
    id: 'all-in-one',
    name: '全部入り',
    alias: 'Utility drawer',
    summary: '検索、ログイン、言語の切り替えまで、1枚にまとめる。',
    how: '上から、検索・主な項目・目立たせたいボタン・補助の項目（言語、SNS）の順に並べる。下の帯は margin-top: auto で底に寄せる。',
    seen: '航空会社、銀行、EC など、機能の多いサイト。パソコン表示ではヘッダーに並んでいたものが、すべてここに入る。',
    good: ['ヘッダーをロゴと三本線だけにできる', 'よく使う「検索」や「ログイン」を、いちばん上に置ける'],
    care: [
      '何でも入れると、探しものが見つからなくなる。検索やカートは、ヘッダーに出したままにすることも考える',
    ],
    Demo: demo(({ onClose }) => <AllInOneNav onPick={onClose} />),
  },
  {
    id: 'tiles',
    name: 'アイコンのグリッド',
    alias: 'Icon grid',
    summary: '項目を、絵と短い名前のタイルにして並べる。',
    how: '項目を3列のグリッドに並べ、開いたら1つずつ遅らせて出す。',
    seen: 'ポータルサイトや、銀行・通信会社などのアプリのメニュー。',
    good: ['絵で覚えてもらえるので、何度も使う人には速い', '押せる面が広い'],
    care: ['絵だけにしない。名前を必ず添える', '項目が増えると、絵の描き分けが難しくなる'],
    Demo: demo(({ onClose }) => <TileNav onPick={onClose} />),
  },
];
