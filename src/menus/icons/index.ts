import type { MenuDef } from '../../catalog';
import { iconDemo } from './IconStage';

export const ICON_MENUS: readonly MenuDef[] = [
  {
    id: 'icon-cross',
    name: '× になる',
    alias: 'Hamburger to close',
    summary: '上下の線が交差して × に。いちばんよく見る形。',
    how: '3本を中央に重ねて置き、上下の線を translate でずらしておく。開いたら translate を 0 に戻しつつ ±45° 回し、真ん中の線は透明にする。',
    seen: 'スマホ向けのサイト全般。迷ったらこれ、という定番。',
    good: ['同じ場所のボタンで閉じられることが、形で伝わる', 'CSS の transition だけで作れる'],
    care: [
      '線だけでは「メニュー」と分からない人もいる。文字を添えると見つけてもらいやすい',
      'ボタンの名前は開閉で変えず、aria-expanded で状態を伝える',
    ],
    Demo: iconDemo(),
  },
];
