import { ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { findProduct, scenes } from '../data/catalog';
import { money } from '../lib/format';
import { Photo } from './Photo';

/** Width / height of each scene photograph, and which vertical slice to favour when it is cropped. */
const framing: Record<string, { ratio: number; focus: number }> = {
  pavilion: { ratio: 2400 / 1266, focus: 0.8 },
  corner: { ratio: 4 / 3, focus: 0.65 },
  garden: { ratio: 1, focus: 0.62 },
};

/**
 * A photograph you can shop from. The picture covers the stage but keeps its own proportions,
 * so hotspots stay on their furniture at any size. On phones it pans sideways.
 */
export function RoomExplorer() {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [spot, setSpot] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);
  const scene = scenes[sceneIndex];
  const { ratio, focus } = framing[scene.id];
  const product = findProduct(scene.spots[spot].slug)!;

  // Bring the chosen piece to the middle when the room is wider than the screen.
  useEffect(() => {
    const el = scroller.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    el.scrollTo?.({ left: (scene.spots[spot].x / 100) * el.scrollWidth - el.clientWidth / 2, behavior: 'smooth' });
  }, [scene, spot]);

  const picture: CSSProperties = {
    width: `max(100cqw, ${ratio * 100}cqh)`,
    height: `max(100cqh, ${100 / ratio}cqw)`,
    marginTop: `calc((100cqh - max(100cqh, ${100 / ratio}cqw)) * ${focus})`,
  };

  return (
    <section aria-label="Explore our rooms" className="relative">
      <div className="h-[27rem] [container-type:size] sm:h-[32rem] lg:h-[clamp(27rem,calc(100svh-7.25rem-5vw),58rem)]">
        <div ref={scroller} className="no-scrollbar h-full overflow-x-auto overflow-y-hidden bg-putty">
          <div key={scene.id} style={picture} className="relative animate-page">
            <Photo name={scene.image} alt={scene.alt} priority sizes="(min-width: 1024px) 100vw, 220vw" />
            {scene.spots.map((s, i) => {
              const p = findProduct(s.slug)!;
              const on = i === spot;
              return (
                <button
                  key={s.slug}
                  type="button"
                  aria-pressed={on}
                  aria-label={`Show ${p.name}, ${p.kind.toLowerCase()}`}
                  onClick={() => setSpot(i)}
                  style={{ left: `${s.x}%`, top: `${s.y}%` }}
                  className="group absolute flex h-11 w-11 -translate-1/2 items-center justify-center rounded-full"
                >
                  <span
                    aria-hidden
                    className={`absolute h-8 w-8 rounded-full border-2 border-chalk bg-char/60 shadow-[0_1px_6px_rgb(36_34_32/0.35)] transition-[scale,opacity] duration-500 ease-settle ${on ? '' : 'scale-50 opacity-0 group-hover:scale-90 group-hover:opacity-100'}`}
                  />
                  <span
                    aria-hidden
                    className="relative h-3.5 w-3.5 rounded-full bg-chalk shadow-[0_0_0_5px_rgb(36_34_32/0.45)]"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-chalk lg:absolute lg:bottom-8 lg:left-8 lg:w-[25rem] lg:rounded-[3px] lg:shadow-2xl">
        <Link key={product.slug} to={`/furniture/${product.slug}`} className="group flex animate-page items-center gap-4 p-4">
          <span className="h-20 w-24 shrink-0 overflow-hidden rounded-[2px] bg-putty">
            <Photo name={product.slug} alt="" sizes="96px" />
          </span>
          <span className="min-w-0 flex-1" aria-live="polite">
            <span className="block text-name font-medium">{product.name}</span>
            <span className="block text-ui text-umber">{product.kind}</span>
            <span className="mt-0.5 block text-ui font-medium tabular-nums">{money(product.price)}</span>
          </span>
          <ArrowRight className="mr-1 h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
        <div role="group" aria-label="Room" className="no-scrollbar flex overflow-x-auto border-t border-char/15 px-2">
          {scenes.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={i === sceneIndex}
              onClick={() => {
                setSceneIndex(i);
                setSpot(0);
              }}
              className={`min-h-12 shrink-0 border-t-2 px-2 text-sm whitespace-nowrap transition-colors ${i === sceneIndex ? 'border-oak font-semibold text-char' : 'border-transparent text-umber hover:text-char'}`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
