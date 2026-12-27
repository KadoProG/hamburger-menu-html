import type { DemoProps, MenuDef } from '../../catalog';
import { SiteDemo } from '../../demo/SiteDemo';
import styles from './drawers.module.css';

type Options = Omit<Parameters<typeof SiteDemo>[0], keyof DemoProps>;

/** 見本サイトに、指定の出し方のメニューを付けた実演を作る */
const demo = (options: Options) =>
  function DrawerDemo(props: DemoProps) {
    return <SiteDemo {...props} {...options} />;
  };

export const DRAWER_MENUS: readonly MenuDef[] = [
  {
    id: 'drawer-left',
    name: '左から重なる',
    alias: 'Off-canvas / Navigation drawer（overlay）',
    summary: 'ページの上に、左から引き出しが重なる。',
    how: 'メニューを画面の左外（translate: -100%）に置いておき、開いたら 0 に戻す。後ろには半透明の幕を敷き、幕を押しても閉じる。',
    seen: 'Android アプリの定番。Material Design の Navigation drawer、Bootstrap の Offcanvas、MUI の Drawer（temporary）、shadcn/ui の Sheet がこの形。',
    good: ['項目が多くても、縦に送って見せられる', '後ろにページが見えるので、どこから開いたかを見失わない'],
    care: [
      '三本線は左上に置くことが多く、右手の親指からは遠い',
      '開いている間は、後ろのページを操作できないようにする（inert）',
    ],
    Demo: demo({ variant: styles.left, burgerSide: 'left', closeButton: true }),
  },
  {
    id: 'drawer-right',
    name: '右から重なる',
    alias: 'Off-canvas（右）',
    summary: '右上の三本線から、右の引き出しが出る。',
    how: '左から重なる形の左右を入れ替えたもの。三本線のすぐ下から出るので、押した場所と出てくる場所がつながる。',
    seen: '日本の企業サイトのスマホ表示に多い。ロゴを左、三本線を右に置く配置と相性がよい。',
    good: ['右手で持ったときに、三本線にも閉じるボタンにも親指が届きやすい', 'ロゴを左上に置ける'],
    care: [
      'スワイプでも開け閉めできるようにするなら、iOS の「画面の端から戻る」操作とぶつからないかを確かめる（MUI は端からのスワイプを切る設定を勧めている）',
    ],
    Demo: demo({ variant: styles.right, closeButton: true }),
  },
  {
    id: 'drawer-push',
    name: '押し出す',
    alias: 'Push',
    summary: 'メニューが出たぶん、ページも横へ押される。',
    how: 'メニューとページの両方を、同じ幅だけ translate で動かす。メニューはページの上に重ならず、横に並ぶ。',
    seen: 'Codrops の Sidebar Transitions（2013年）に Push の名前で載っている形。',
    good: ['ページとメニューが地続きに見え、位置関係が分かりやすい'],
    care: [
      'ページ全体を動かすので、position: fixed の部品があるとずれやすい',
      '押し出されたページは見えていても操作はできない。押したら閉じる、にしておく',
    ],
    Demo: demo({ variant: styles.push, burgerSide: 'left' }),
  },
  {
    id: 'drawer-reveal',
    name: '下から現れる',
    alias: 'Reveal',
    summary: 'ページが横へずれて、下に敷いてあったメニューが見える。',
    how: 'メニューはページの下（z-index が下）に動かさずに置き、ページだけを横へ translate する。ページに影を付けると、上に乗っている感じが出る。',
    seen: 'Codrops の Sidebar Transitions（2013年）に Reveal の名前で載っている形。',
    good: ['「ページをめくると裏にメニューがある」という見立てが伝わりやすい'],
    care: ['メニューが止まっているので、出てくる動きとしては地味。項目を少し拡大しながら出すなどで補う'],
    Demo: demo({ variant: styles.reveal, burgerSide: 'left' }),
  },
  {
    id: 'drawer-scale',
    name: '奥へ縮む',
    alias: 'Scale down / Perspective',
    summary: 'ページが小さくなって端へ寄り、空いたところにメニュー。',
    how: 'ページに scale と translate を同時にかけ、角を丸めて影を付ける。メニューは濃い色の背景で、下に敷いておく。',
    seen: 'デザイン性を見せたいアプリやポートフォリオ。Codrops の Sidebar Transitions の Scale down pusher がこの系統。',
    good: ['元のページが小さく見え続けるので、戻る先が分かる', '動きに奥行きがあり、印象に残る'],
    care: ['ページを縮めるぶん、メニューに使える幅は狭い。項目は短く、少なく'],
    Demo: demo({ variant: styles.scale, burgerSide: 'left' }),
  },
  {
    id: 'drawer-door',
    name: '扉のように開く',
    alias: '3D rotate',
    summary: 'ページが扉のように奥へ回って、メニューが見える。',
    how: '親に perspective を付け、ページを rotateY で回しながら横へずらす。回転の軸は左端。',
    seen: 'Codrops の Sidebar Transitions の Rotate pusher や Open door がこの系統。演出を強く見せたいキャンペーンサイトなど。',
    good: ['ひと目で覚えてもらえる、強い演出'],
    care: [
      '毎回見ると長く感じる。何度も開くメニューには向かない',
      '3D の変形は、ブラウザによって崩れることがある。Codrops の記事にも、fixed の部品がずれる報告が付いている',
      '「動きを減らす」設定の人には、回転なしで切り替える',
    ],
    Demo: demo({ variant: styles.door, burgerSide: 'left' }),
  },
  {
    id: 'drawer-full',
    name: '幅いっぱいに横から',
    alias: 'Full-width slide',
    summary: '引き出しを画面の幅いっぱいまで広げた形。',
    how: '横から重なる形の幅を 100% にしたもの。後ろが見えないので幕は要らず、閉じるボタンを必ず中に置く。',
    seen: 'EC サイトやニュースサイトなど、項目の多いサイトのスマホ表示。',
    good: ['幅を全部使えるので、長い項目名や2段目の項目も収まる'],
    care: ['後ろのページが見えないので、閉じるボタンを見つけやすい場所に置く'],
    Demo: demo({ variant: styles.full, closeButton: true }),
  },
  {
    id: 'drawer-bounce',
    name: '弾んで出る',
    alias: 'Elastic / Bouncy',
    summary: '少し行きすぎてから戻る、やわらかい出方。',
    how: 'transition の速度曲線を cubic-bezier(0.3, 1.55, 0.5, 1) のように 1 を超える値にして、行きすぎを作る。項目も1つずつ遅らせて出す。',
    seen: '子ども向け・食べ物・ゲームなど、親しみを出したいサイト。Codrops の Off-Canvas Menu Effects（2014年）には、SVG の縁をたわませる Elastic や Bubble のデモがある。',
    good: ['サイトの性格を、動きで伝えられる'],
    care: ['行きすぎたときに端の隙間が見えないよう、メニューを少し大きく作っておく'],
    Demo: demo({ variant: styles.bounce, burgerSide: 'left' }),
  },
  {
    id: 'drawer-float',
    name: '浮かせたカード',
    alias: 'Floating / Inset drawer',
    summary: '画面の端から少し離した、角丸のカードとして出す。',
    how: '引き出しの上下左に余白を取り、角を丸めて影を付ける。選んでいる項目は、丸い背景で示す。',
    seen: '最近のダッシュボードや SaaS のアプリ。',
    good: ['重なっていることがはっきり分かり、軽く見える'],
    care: ['余白のぶん、使える幅は狭くなる'],
    Demo: demo({ variant: styles.float, burgerSide: 'left', closeButton: true }),
  },
];
