export type GuidePoint = {
  title: string;
  body: string;
  /** 出典の名前と URL */
  source: readonly [string, string];
};

/** 三本線の由来。一覧の頭に出す */
export const ORIGIN =
  '三本線のアイコンは、1981年に Norm Cox が Xerox Star のためにデザインしたもの。2009年ごろからスマホのアプリで広まり、形がハンバーガーに似ていることからこの名前で呼ばれるようになった。';

/** 作るときの要点。調べた記事や仕様から、実装に効くものを選んだ */
export const GUIDE: readonly GuidePoint[] = [
  {
    title: '隠すと、使われにくくなる',
    body: 'NN/g の調査（2016年）では、ナビゲーションを隠すと使われる割合が下がった。パソコンでは隠したもの 27%・見せたもの 48%、スマホでは隠したもの 57%・一部を見せたもの 86%。隠すと、用事を済ませるまでの時間もパソコンで 39% 以上、スマホで 15% 延びた。主な行き先が4つ以下なら、隠さずに見せる。',
    source: ['NN/g: Hamburger Menus and Hidden Navigation Hurt UX Metrics', 'https://www.nngroup.com/articles/hamburger-menus/'],
  },
  {
    title: 'いつもの形を、いつもの場所に',
    body: '三本線はいまでは概ね通じるが、枠で囲んだり飾りを足したりすると別のものに見られやすい。ふつうの3本線を画面の上の角に置き、「メニュー」の文字を添えると確実になる。デジタル庁のデザインシステムも、アイコンだけにせず文字を添えるよう求めている。',
    source: [
      'NN/g: Hamburger Menu Icon Recognizability',
      'https://www.nngroup.com/articles/hamburger-menu-icon-recognizability/',
    ],
  },
  {
    title: 'button 要素に aria-expanded を付ける',
    body: '開閉するものは button で作り、開いているかどうかを aria-expanded の true / false で伝える。開く相手は aria-controls で結ぶ。ナビゲーションの開閉なら、aria-haspopup は要らない。',
    source: [
      'MDN: aria-expanded',
      'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-expanded',
    ],
  },
  {
    title: 'Esc で閉じて、フォーカスを戻す',
    body: 'Enter と Space で開閉でき、Esc で閉じたら、開いたボタンへフォーカスを戻す。全面を覆うメニューでは、開いている間フォーカスが後ろのページへ出ていかないようにする。',
    source: [
      'WAI-ARIA APG: Disclosure Navigation Menu',
      'https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/',
    ],
  },
  {
    title: '見える文字と、読み上げる名前をそろえる',
    body: 'ボタンに「MENU」と書いてあるなら、読み上げられる名前にもその文字を含める。アイコンだけのボタンには、aria-label で名前を付ける。',
    source: ['WCAG 2.2: 2.5.3 Label in Name', 'https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html'],
  },
  {
    title: '押せる範囲を十分に取る',
    body: 'WCAG は 24×24 CSS ピクセル以上を求めている。指で押すボタンなら、44〜48 ピクセル四方あると押しやすい。線は細くても、ボタンの余白で範囲を確保する。',
    source: [
      'WCAG 2.2: 2.5.8 Target Size (Minimum)',
      'https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html',
    ],
  },
  {
    title: '動きは控えめに、止められるように',
    body: '開閉の動きは 0.2〜0.4 秒に収める。回転や行きすぎのある動きは、端末の「動きを減らす」設定（prefers-reduced-motion）のときに省く。',
    source: [
      'MDN: prefers-reduced-motion',
      'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion',
    ],
  },
  {
    title: '閉じている間は、メニューにフォーカスを入れない',
    body: '画面の外へ動かしただけのメニューには、Tab キーでフォーカスが入ってしまう。閉じている間は inert や hidden を付けるか、visibility を切り替える。開いている間は、後ろのページのほうに inert を付ける。見た目では分からないので、後ろを暗くするなどして示す。',
    source: ['MDN: inert', 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inert'],
  },
  {
    title: '後ろのページが一緒に動かないようにする',
    body: 'メニューを送りきったあと、後ろのページまで動いてしまうことがある。body の overflow: hidden だけでは iOS の Safari で止まりきらないので、overscroll-behavior も合わせて使う。',
    source: ['ICS MEDIA: モーダルと後ろのページのスクロールを扱った記事', 'https://ics.media/entry/220620/'],
  },
  {
    title: 'アイコンは文字ではなく、要素か SVG で描く',
    body: '「☰」の文字は、端末によってぼやけたり、表示されなかったりする。span を3本並べるか、SVG で描く。',
    source: ['CSS-Tricks: Three Line Menu Navicon', 'https://css-tricks.com/three-line-menu-navicon/'],
  },
];
