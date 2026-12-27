import type { DemoProps, MenuDef } from '../../catalog';
import { NavList } from '../../demo/NavList';
import { SiteDemo } from '../../demo/SiteDemo';
import styles from './vertical.module.css';

type Options = Omit<Parameters<typeof SiteDemo>[0], keyof DemoProps>;

const demo = (options: Options) =>
  function VerticalDemo(props: DemoProps) {
    return <SiteDemo {...props} {...options} />;
  };

/** つまみの付いた、下から出るメニュー */
function BottomSheetDemo(props: DemoProps) {
  return (
    <SiteDemo {...props} variant={styles.bottomSheet}>
      <span className={styles.handle} aria-hidden="true" />
      <NavList onPick={props.onClose} />
    </SiteDemo>
  );
}

export const VERTICAL_MENUS: readonly MenuDef[] = [
  {
    id: 'dropdown',
    name: 'ヘッダーの下に開く',
    alias: 'Dropdown / Collapse',
    summary: 'ヘッダーのすぐ下に、項目が縦に並んで開く。',
    how: 'メニューをヘッダーの下に重ねて置き、clip-path: inset() で下の端から切り抜いておく。開いたら切り抜きを外す。高さを数えなくてよいのが利点。',
    seen: 'Bootstrap の Navbar（Collapse）の既定の形。小さめのサイトや、ドキュメントのサイトに多い。',
    good: ['三本線がそのまま閉じるボタンになり、閉じ方に迷わない', '項目が少ないサイトなら、これで足りる'],
    care: ['項目が多いと画面からはみ出す。はみ出すなら、メニューの中を縦に送れるようにする'],
    Demo: demo({ variant: styles.dropdown, keepHeader: true }),
  },
  {
    id: 'dropdown-push',
    name: 'ページを押し下げる',
    alias: 'Push down / Expand',
    summary: 'メニューが開いたぶん、本文が下へずれる。',
    how: 'メニューの高さだけ、本文を translate で下へ動かす。実際のサイトでは、メニューを本文の流れの中に置いて高さを 0 から広げても同じ見た目になる。',
    seen: '昔ながらのレスポンシブ対応のサイト。メニューが本文の上に重ならない。',
    good: ['本文を隠さないので、幕が要らない', 'ページの一部として開くので、仕組みが単純'],
    care: ['高さを動かすと、本文の組み直しが毎フレーム起きて重くなりやすい。translate や grid-template-rows で動かす'],
    Demo: demo({ variant: styles.pushDown, keepHeader: true }),
  },
  {
    id: 'top-sheet',
    name: '上から降りる',
    alias: 'Top sheet / Slide down',
    summary: 'ヘッダーの下から、全面の幕が降りてくる。',
    how: 'ヘッダーより下の全面を覆うメニューを、translate: 0 -100% で上に隠しておく。ヘッダーを手前に出しておくと、その裏から降りてくるように見える。',
    seen: 'ブランドサイトや EC サイトのスマホ表示。ヘッダーを残したまま全面を使える。',
    good: ['ロゴと三本線が残るので、サイトの中にいることが分かる', '全面を使えるので、項目を大きく並べられる'],
    care: ['降りてくる距離が長いので、速度は 0.3〜0.4 秒に収める'],
    Demo: demo({ variant: styles.topSheet, keepHeader: true }),
  },
  {
    id: 'bottom-sheet',
    name: '下からせり上がる',
    alias: 'Bottom sheet',
    summary: '画面の下から、角の丸いシートが上がってくる。',
    how: '画面の下に付けたメニューを translate: 0 100% で隠しておく。上の角を丸め、つまみを付けると、下へ払って閉じられることが伝わる。',
    seen: 'iOS・Android のアプリで広く使われる。Material Design の Bottom sheet、Bootstrap の Offcanvas（bottom）。NN/g は Google Maps や Apple Podcasts を例に挙げている。',
    good: ['項目が親指のすぐ近くに出る。大きなスマホでも片手で届く'],
    care: [
      '三本線が上にあると、押した場所と出てくる場所が離れる。下のバーと組み合わせたい',
      '下へのスワイプで閉じられるようにする',
    ],
    Demo: BottomSheetDemo,
  },
  {
    id: 'bottom-bar',
    name: '下のバーから',
    alias: 'Bottom navigation bar',
    summary: 'ヘッダーごと画面の下へ。メニューはその上に伸びる。',
    how: 'ロゴと三本線の並ぶバーを画面の下に固定し、メニューはバーのすぐ上へ translate で出す。',
    seen: '親指での操作を優先したサイトやアプリ。ブラウザのアドレスバーを下に置く流れと同じ考え方。',
    good: ['三本線も項目も、親指の届く範囲に収まる'],
    care: ['ブラウザ自身の下のバーと重なる。env(safe-area-inset-bottom) で余白を取る'],
    Demo: demo({ variant: styles.bottomBar, keepHeader: true }),
  },
  {
    id: 'popover',
    name: '吹き出し',
    alias: 'Popover / Menu',
    summary: '三本線のすぐ下に、小さなカードとして開く。',
    how: '三本線の近くを起点（transform-origin）にして、scale と opacity で小さく出す。外を押すと閉じる。HTML の popover 属性でも作れる。',
    seen: 'Web アプリの右上のメニューや、タブレット幅のサイト。項目が数個のとき。',
    good: ['ページをほとんど隠さない', '開閉が速い'],
    care: ['項目が多いサイトには向かない', '外を押しても、Esc でも閉じられるようにする'],
    Demo: demo({ variant: styles.popover, keepHeader: true }),
  },
];
