import type { CSSProperties } from 'react';
import type { DemoProps, MenuDef } from '../../catalog';
import { NavList } from '../../demo/NavList';
import { SiteDemo } from '../../demo/SiteDemo';
import styles from './fullscreen.module.css';

/** 全画面のメニューの実演を作る。三本線はヘッダーに残り、そのまま閉じるボタンになる */
const demo = (variant: string) =>
  function FullscreenDemo(props: DemoProps) {
    return <SiteDemo {...props} variant={`${styles.fs} ${variant}`} keepHeader />;
  };

/** 帯を5本敷いた、ブラインドの実演 */
function BlindsDemo(props: DemoProps) {
  return (
    <SiteDemo {...props} variant={`${styles.fs} ${styles.blinds}`} keepHeader>
      {Array.from({ length: 5 }, (_, i) => (
        <i key={i} className={styles.strip} style={{ '--i': i } as CSSProperties} aria-hidden="true" />
      ))}
      <NavList onPick={props.onClose} />
    </SiteDemo>
  );
}

const TRAP = '全面を覆うので、開いている間はフォーカスをメニューの中に閉じ込める（dialog 要素が向く）';
const REDUCE = '「動きを減らす」設定の人には、フェードだけで切り替える';

export const FULLSCREEN_MENUS: readonly MenuDef[] = [
  {
    id: 'fs-fade',
    name: 'フェード',
    alias: 'Fullscreen overlay',
    summary: '画面全体が、ふわっとメニューに切り替わる。',
    how: '全面を覆うメニューを opacity: 0 で重ねておき、1 にする。ヘッダーは手前に残して背景を透かし、三本線を閉じるボタンとして使う。',
    seen: 'ブランドサイト、コーポレートサイトのスマホ表示。全画面メニューのいちばん基本の形。',
    good: ['どんなデザインにもなじむ', '項目を大きく、ゆったり並べられる'],
    care: [TRAP, '後ろのページが縦に動かないよう、開いている間は body のスクロールを止める'],
    Demo: demo(styles.fade),
  },
  {
    id: 'fs-circle',
    name: '円が広がる',
    alias: 'Circular reveal',
    summary: '三本線を中心に、丸い色面が画面いっぱいに広がる。',
    how: 'clip-path: circle(0 at 三本線の位置) を circle(160% at …) へ広げる。中心を三本線に合わせると、ボタンから色があふれ出すように見える。',
    seen: 'ポートフォリオやキャンペーンサイトに多い。CSS だけで作る見本がたくさん出回っている。',
    good: ['押した場所から広がるので、何が起きたかが分かりやすい', '色面で印象を強く残せる'],
    care: ['半径は、いちばん遠い角まで届く大きさにする（足りないと角が欠ける）', REDUCE],
    Demo: demo(styles.circle),
  },
  {
    id: 'fs-curtain',
    name: 'カーテン',
    alias: 'Curtain / Split',
    summary: '左右から幕が閉まり、そのあと項目が出る。',
    how: 'メニューの ::before と ::after を左右半分ずつの幕にして、外から translate で寄せる。項目は幕が閉まるころに、遅らせて出す。',
    seen: '舞台・映画・ホテルなど、演出を見せたいサイト。上下に閉まる形もある。',
    good: ['切り替わりに区切りが付き、場面が変わった印象を出せる'],
    care: ['幕が閉まるまで項目が出ないので、全体を 0.5 秒ほどに収める', REDUCE],
    Demo: demo(styles.curtain),
  },
  {
    id: 'fs-blinds',
    name: 'ブラインド',
    alias: 'Blinds / Stripes',
    summary: '横長の帯が、上から順に伸びて画面を埋める。',
    how: '帯を5本重ねて敷き、scale: 0 1 から 1 へ横に伸ばす。transition-delay を1本ずつずらす。',
    seen: '演出を重視したサイト。Codrops の Fullscreen Overlay Styles（2014年）には、小さな箱が順に画面を埋める Little Boxes がある。',
    good: ['リズムのある動きで、印象に残る'],
    care: ['帯のつなぎ目に隙間が出ないよう、高さを少し重ねる', REDUCE],
    Demo: BlindsDemo,
  },
  {
    id: 'fs-wipe',
    name: '斜めに拭う',
    alias: 'Diagonal wipe',
    summary: '斜めの縁を持つ色面が、右から左へ画面を拭う。',
    how: 'clip-path: polygon() の4点を動かす。上の辺と下の辺で進み具合をずらすと、縁が斜めになる。',
    seen: 'スポーツ・音楽・ゲームなど、勢いを見せたいサイト。',
    good: ['速さや勢いを感じさせる'],
    care: ['polygon は、開閉で点の数をそろえないと動きがつながらない', REDUCE],
    Demo: demo(styles.wipe),
  },
  {
    id: 'fs-stagger',
    name: '項目が順に出る',
    alias: 'Staggered items',
    summary: '地がフェードしたあと、項目が1つずつ下から現れる。',
    how: '項目ごとに順番（--i）を持たせ、transition-delay を calc(var(--i) * 0.06s) でずらす。閉じるときは遅らせず、いっせいに消す。',
    seen: '全画面メニューの定番の味付け。ほかの出し方と組み合わせて使われる。日本の企業サイトにも多い。',
    good: ['項目を上から順に読ませられる', '少しの手間で、丁寧な印象になる'],
    care: ['項目が多いと、最後が出るまで待たされる。ずらす幅は合計で 0.4 秒ほどまで'],
    Demo: demo(styles.stagger),
  },
  {
    id: 'fs-zoom',
    name: '奥から迫る',
    alias: 'Scale / Zoom',
    summary: '後ろの本文が小さくなり、メニューが手前から重なる。',
    how: 'メニューは scale: 1.25 から 1 へ縮めながら出し、本文は 0.9 へ縮める。2つを逆向きに動かすと、奥行きが出る。',
    seen: '写真を主役にしたサイト。Codrops の Fullscreen Overlay Styles（2014年）に Scale や Content Scale の名前のデモがある。',
    good: ['層が入れ替わる感じが出て、全面を覆っても唐突に見えない'],
    care: [REDUCE],
    Demo: demo(styles.zoom),
  },
  {
    id: 'fs-glass',
    name: 'すりガラス',
    alias: 'Frosted glass / Blur',
    summary: '後ろのページをぼかして、その上に項目を並べる。',
    how: 'メニューの地を半透明にして backdrop-filter: blur() を付ける。後ろのページがぼけて透ける。',
    seen: 'iOS や macOS の見た目にならったサイトやアプリ。',
    good: ['後ろが透けるので、ページを離れていないことが伝わる'],
    care: [
      '後ろの色によって、文字が読みにくくなる。地の濃さを十分に取る',
      'backdrop-filter は重い。広い面に使うなら、古い端末での動きを確かめる',
    ],
    Demo: demo(styles.glass),
  },
  {
    id: 'fs-big-type',
    name: '大きな文字',
    alias: 'Big typography',
    summary: '番号を振った大きな文字が、下からせり上がる。',
    how: '項目ごとに overflow: hidden の窓を作り、中の文字を translate: 0 110% から 0 へ上げる。番号は CSS のカウンターで振る。',
    seen: 'デザイン事務所やポートフォリオ、雑誌風のサイト。',
    good: ['メニューそのものを、見せ場にできる', '項目が少ないサイトほど映える'],
    care: ['長い項目名は折り返す。文字の大きさは、いちばん長い項目に合わせて決める'],
    Demo: demo(styles.bigType),
  },
  {
    id: 'fs-expand',
    name: 'ヘッダーが広がる',
    alias: 'Expanding header',
    summary: 'ヘッダーの地が下へ伸びて、そのまま全画面のメニューになる。',
    how: 'ヘッダーと同じ色の全面を、clip-path: inset() でヘッダーの高さだけ見せておく。開いたら切り抜きを外し、項目を上から順に出す。',
    seen: 'Apple（日本）のサイトのスマホ表示がこの形。ヘッダーのすぐ下から画面いっぱいの高さのメニューが開き、大きな文字の項目が縦に並ぶ。開いている間、後ろのページは送れない。',
    good: ['ヘッダーの続きとして開くので、切り替わりがなめらか', 'ロゴと三本線の位置が動かない'],
    care: [TRAP],
    Demo: demo(styles.expand),
  },
  {
    id: 'fs-rise',
    name: '下から全面',
    alias: 'Slide up',
    summary: '色面が画面の下から上がってきて、全体を覆う。',
    how: '全面を覆うメニューを translate: 0 100% で下に隠しておき、0 へ上げる。',
    seen: 'アプリの「モーダル」と同じ動き。新しい画面が上に重なる、という見立て。',
    good: ['アプリに慣れた人には、なじみのある動き'],
    care: ['下から出たものは、下へ払って閉じたくなる。スワイプで閉じる操作も考える'],
    Demo: demo(styles.rise),
  },
  {
    id: 'fs-split',
    name: '上下から合わさる',
    alias: 'Split panels',
    summary: '左半分は上から、右半分は下から。2枚が合わさって画面を覆う。',
    how: '画面を左右に割った2枚を ::before と ::after で作り、片方は上、もう片方は下に隠しておく。2枚が閉まりきってから、項目をフェードで出す。',
    seen: '演出を見せたいポートフォリオやキャンペーンサイト。CSS だけで作る見本が出回っている。',
    good: ['左右のカーテンより動きが大きく、切り替わりがはっきりする'],
    care: ['2枚のつなぎ目に隙間が出ないよう、少し重ねる', REDUCE],
    Demo: demo(styles.split),
  },
  {
    id: 'fs-stand',
    name: '奥から起き上がる',
    alias: 'Huge Inc style',
    summary: '地がフェードする間に、奥へ倒れていた項目が起き上がる。',
    how: 'メニューに perspective を付け、項目の並びを translateY(-25%) rotateX(35deg)・opacity: 0.4 から元へ戻す。地は opacity だけで出す。',
    seen: 'Codrops の Fullscreen Overlay Styles（2014年）に Huge Inc の名前で載っている形。',
    good: ['地は静かに、項目だけに動きがある。上品に見える'],
    care: [TRAP, REDUCE],
    Demo: demo(styles.stand),
  },
];
