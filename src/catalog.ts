import type { ComponentType } from 'react';
import { DRAWER_MENUS } from './menus/drawers';
import { FULLSCREEN_MENUS } from './menus/fullscreen';
import { ICON_MENUS } from './menus/icons';
import { NESTED_MENUS } from './menus/nested';
import { RELATIVE_MENUS } from './menus/relatives';
import { VERTICAL_MENUS } from './menus/vertical';

/** 実演の部品が受け取るもの */
export type DemoProps = {
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  /** 一覧の小さなプレビューか。操作はできず、外から開閉される */
  preview: boolean;
};

export type CategoryId = 'icons' | 'drawers' | 'vertical' | 'fullscreen' | 'nested' | 'relatives';

export type CategoryDef = {
  id: CategoryId;
  name: string;
  lead: string;
  /** 実演の枠。phone はスマホの画面、stage はアイコンだけを大きく置く台 */
  frame: 'phone' | 'stage';
};

export type MenuDef = {
  /** URL にも使う */
  id: string;
  name: string;
  /** 英語などでの呼び名 */
  alias?: string;
  /** 一覧に出す、ひとことの説明 */
  summary: string;
  /** どう動くか、どう作るか */
  how: string;
  /** よく見かける場所 */
  seen: string;
  /** 向いている場面 */
  good: readonly string[];
  /** 気をつけること */
  care: readonly string[];
  Demo: ComponentType<DemoProps>;
};

export const CATEGORIES: readonly CategoryDef[] = [
  {
    id: 'icons',
    name: 'アイコンの動き',
    lead: '三本線が、開いたときにどう形を変えるか。',
    frame: 'stage',
  },
  {
    id: 'drawers',
    name: '横から出る',
    lead: '引き出しのように、画面の横から出てくるメニュー。ドロワー、オフキャンバスとも呼ぶ。',
    frame: 'phone',
  },
  {
    id: 'vertical',
    name: '上下から出る',
    lead: 'ヘッダーの下に開いたり、画面の下からせり上がったりするメニュー。',
    frame: 'phone',
  },
  {
    id: 'fullscreen',
    name: '全画面',
    lead: '画面全体を覆うメニュー。項目を大きく見せられ、出し方で印象が変わる。',
    frame: 'phone',
  },
  {
    id: 'nested',
    name: '階層と中身',
    lead: '項目が多いとき、開いたメニューの中をどう整理するか。',
    frame: 'phone',
  },
  {
    id: 'relatives',
    name: '仲間と代わりの形',
    lead: 'ケバブやベントーなど三本線の仲間と、三本線に頼りきらないナビゲーション。',
    frame: 'phone',
  },
];

/** 分類ごとのメニュー。増やすときは、src/menus/<分類>/ に足す */
export const MENUS: Readonly<Record<CategoryId, readonly MenuDef[]>> = {
  icons: ICON_MENUS,
  drawers: DRAWER_MENUS,
  vertical: VERTICAL_MENUS,
  fullscreen: FULLSCREEN_MENUS,
  nested: NESTED_MENUS,
  relatives: RELATIVE_MENUS,
};

export type MenuEntry = { menu: MenuDef; category: CategoryDef };

/** 一覧に並ぶ順の、すべてのメニュー */
export const ENTRIES: readonly MenuEntry[] = CATEGORIES.flatMap((category) =>
  MENUS[category.id].map((menu) => ({ menu, category })),
);
