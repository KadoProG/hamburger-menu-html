import { useEffect, useRef, useState } from 'react';
import type { MenuEntry } from '../catalog';
import { useAutoplay } from '../lib/autoplay';
import { Frame } from './Frame';

const noop = () => {};

type Props = {
  entry: MenuEntry;
  /** 一覧での順番。開閉のタイミングをずらすのに使う */
  index: number;
};

/** 一覧の小さな実演。画面に入っている間だけ、自動で開いたり閉じたりする。操作はできない */
export function Preview({ entry, index }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const autoplay = useAutoplay();

  useEffect(() => {
    if (!autoplay) return;
    let timer = 0;
    const tick = () => {
      setOpen((prev) => !prev);
      timer = window.setTimeout(tick, 1800);
    };
    const observer = new IntersectionObserver(
      ([item]) => {
        window.clearTimeout(timer);
        if (item.isIntersecting) timer = window.setTimeout(tick, 500 + (index % 6) * 220);
        else setOpen(false);
      },
      { threshold: 0.35 },
    );
    observer.observe(ref.current!);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [autoplay, index]);

  const { Demo } = entry.menu;
  return (
    <div ref={ref} inert aria-hidden="true">
      <Frame kind={entry.category.frame}>
        <Demo open={autoplay && open} onToggle={noop} onClose={noop} preview />
      </Frame>
    </div>
  );
}
