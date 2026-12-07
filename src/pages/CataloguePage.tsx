import { LayoutGrid, List } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Photo } from '../components/Photo';
import { ProductCard } from '../components/ProductCard';
import { categories, dimensions, filterProducts, priceBands, rooms, type Product } from '../data/catalog';
import { usePageTitle } from '../hooks/usePageTitle';
import { useShowActive } from '../hooks/useShowActive';
import { money } from '../lib/format';

/** A repeating magazine rhythm: one wide and one narrow, then three across. */
const spans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-4', 'lg:col-span-4', 'lg:col-span-4'];

function Gallery({ items }: { items: Product[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-12 lg:gap-x-4 lg:gap-y-16">
      {items.map((p, i) => {
        const large = i % 5 < 2;
        return (
          <li key={p.slug} className={`animate-page ${i % 5 === 0 ? 'col-span-2' : ''} ${spans[i % 5]}`}>
            <ProductCard
              product={p}
              priority={i < 2}
              frame={`${i % 5 === 0 ? 'aspect-[4/3]' : 'aspect-[4/5]'} lg:aspect-auto ${large ? 'lg:h-[38rem]' : 'lg:h-[29rem]'}`}
              sizes={large ? '(min-width: 1024px) 58vw, 100vw' : '(min-width: 1024px) 33vw, 50vw'}
            />
          </li>
        );
      })}
    </ul>
  );
}

/** The same pieces as a plain index, for people comparing sizes and prices. */
function Index({ items }: { items: Product[] }) {
  const [active, setActive] = useState(items[0]);
  const shown = items.includes(active) ? active : items[0];
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_24rem] xl:grid-cols-[1fr_30rem]">
      <ul className="border-b border-char/20">
        {items.map((p) => (
          <li key={p.slug} className="border-t border-char/20">
            <Link
              to={`/furniture/${p.slug}`}
              onMouseEnter={() => setActive(p)}
              onFocus={() => setActive(p)}
              className="grid grid-cols-[1fr_auto] items-baseline gap-x-5 py-3.5 transition-[padding,color] duration-300 ease-settle hover:pl-3 hover:text-rust md:grid-cols-[1.1fr_1.2fr_1.1fr_5rem]"
            >
              <span className="text-name font-medium">{p.name}</span>
              <span className="order-3 text-ui text-umber md:order-none">{p.kind}</span>
              <span className="order-4 text-right text-ui text-umber tabular-nums md:order-none md:text-left">{dimensions(p)}</span>
              <span className="text-right font-medium tabular-nums">{money(p.price)}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="sticky top-28 hidden aspect-[4/5] self-start overflow-hidden rounded-[3px] bg-putty lg:block">
        <Photo key={shown.slug} name={shown.slug} alt={shown.alt} sizes="30rem" className="animate-page" />
      </div>
    </div>
  );
}

export function CataloguePage() {
  const [params, setParams] = useSearchParams();
  const category = params.get('category');
  const room = params.get('room');
  const price = params.get('price') ?? '';
  const sort = params.get('sort') ?? '';
  const view = params.get('view') === 'index' ? 'index' : 'gallery';

  const currentRoom = rooms.find((r) => r.slug === room);
  const currentCategory = categories.find((c) => c.slug === category);
  const title = currentCategory?.label ?? (currentRoom ? `${currentRoom.label} room`.replace('Bedroom room', 'Bedroom').replace('Work room', 'Workspace') : 'All furniture');
  usePageTitle(title);

  const tabs = useShowActive<HTMLDivElement>(category);

  const results = useMemo(() => filterProducts({ category, room, price, sort }), [category, room, price, sort]);

  // Filters live in the URL so a view can be shared.
  const set = (key: string, value: string) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value) next.set(key, value);
        else next.delete(key);
        return next;
      },
      { replace: true },
    );
  const clear = () => setParams(view === 'index' ? { view } : {}, { replace: true });
  const filtered = !!(category || room || price);

  const select = 'min-h-11 min-w-0 flex-[1_1_40%] rounded-[3px] border border-char/30 bg-transparent px-1.5 font-medium min-[360px]:flex-[1_1_30%] sm:flex-none! sm:px-3 transition-colors hover:border-char';
  const viewButton = (on: boolean) => `flex h-11 w-11 items-center justify-center rounded-[3px] transition-colors ${on ? 'bg-char text-chalk' : 'hover:bg-putty'}`;

  return (
    <div className="wrap pt-6 pb-24 lg:pb-36">
      <h1 className="text-title">{title}</h1>

      <div ref={tabs} className="no-scrollbar -mx-4 mt-8 flex gap-x-7 overflow-x-auto border-b border-char/20 px-4 sm:mx-0 sm:px-0 lg:mt-12" role="group" aria-label="Type">
        {[{ slug: '', label: 'Everything' }, ...categories].map((c) => {
          const on = c.slug === (category ?? '');
          return (
            <button
              key={c.label}
              type="button"
              aria-pressed={on}
              onClick={() => set('category', c.slug)}
              className={`min-h-12 shrink-0 border-b-3 text-base whitespace-nowrap transition-colors ${on ? 'border-oak font-semibold' : 'border-transparent text-umber hover:text-char'}`}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      <div className="mt-4 mb-8 flex flex-wrap items-center gap-2 lg:mb-10">
        <select aria-label="Room" value={room ?? ''} onChange={(e) => set('room', e.target.value)} className={select}>
          <option value="">Any room</option>
          {rooms.map((r) => (
            <option key={r.slug} value={r.slug}>
              {r.label}
            </option>
          ))}
        </select>
        <select aria-label="Price" value={price} onChange={(e) => set('price', e.target.value)} className={select}>
          <option value="">Any price</option>
          {priceBands.map((b) => (
            <option key={b.value} value={b.value}>
              {b.label}
            </option>
          ))}
        </select>
        <select aria-label="Sort" value={sort} onChange={(e) => set('sort', e.target.value)} className={select}>
          <option value="">Newest</option>
          <option value="price-asc">Price, low to high</option>
          <option value="price-desc">Price, high to low</option>
          <option value="lead">Soonest ready</option>
        </select>
        {filtered && (
          <button type="button" onClick={clear} className="link min-h-11 sm:px-2">
            Clear filters
          </button>
        )}
        <div className="ml-auto flex items-center gap-1 max-sm:flex-1">
          <p role="status" className="mr-auto text-ui whitespace-nowrap text-umber sm:mr-3">
            {results.length} {results.length === 1 ? 'piece' : 'pieces'}
          </p>
          <button type="button" aria-label="Gallery view" aria-pressed={view === 'gallery'} onClick={() => set('view', '')} className={viewButton(view === 'gallery')}>
            <LayoutGrid className="h-5 w-5" strokeWidth={1.8} />
          </button>
          <button type="button" aria-label="Index view" aria-pressed={view === 'index'} onClick={() => set('view', 'index')} className={viewButton(view === 'index')}>
            <List className="h-5 w-5" strokeWidth={1.8} />
          </button>
        </div>
      </div>

      {results.length === 0 ? (
        <div className="py-16">
          <h2 className="text-panel">Nothing matches all of that</h2>
          <p className="mt-3 max-w-md text-umber">We also make to order. Clear the filters, or tell us what you need.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={clear} className="btn btn-main">
              Show everything
            </button>
            <Link to="/visit" className="btn btn-line">
              Talk to us
            </Link>
          </div>
        </div>
      ) : view === 'index' ? (
        <Index items={results} />
      ) : (
        <Gallery items={results} />
      )}
    </div>
  );
}
