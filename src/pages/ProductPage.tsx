import { Bookmark } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FitChecker } from '../components/FitChecker';
import { Photo } from '../components/Photo';
import { ProductCard } from '../components/ProductCard';
import { useShortlist } from '../context/ShortlistContext';
import { useToast } from '../context/ToastContext';
import { categories, dimensions, findProduct, finishes, pairsWith, type Finish, type Product } from '../data/catalog';
import { usePageTitle } from '../hooks/usePageTitle';
import { money } from '../lib/format';
import { NotFoundPage } from './NotFoundPage';

export function ProductPage() {
  const product = findProduct(useParams().slug);
  return product ? <ProductView key={product.slug} product={product} /> : <NotFoundPage />;
}

function ProductView({ product }: { product: Product }) {
  usePageTitle(`${product.name} ${product.kind.toLowerCase()}`);
  const { items, save, remove } = useShortlist();
  const toast = useToast();
  const saved = items.find((i) => i.slug === product.slug);
  const [finish, setFinish] = useState<Finish>(saved?.finish ?? product.finishes[0]);
  const category = categories.find((c) => c.slug === product.category)!;

  const choose = (f: Finish) => {
    setFinish(f);
    if (saved) save(product.slug, f); // keep a saved piece in step with the swatch
  };

  return (
    <>
      <div className="wrap grid gap-x-12 gap-y-8 pt-2 pb-16 lg:grid-cols-12 lg:pb-24">
        <div className="-mx-4 h-[58svh] overflow-hidden bg-putty sm:mx-0 sm:rounded-[3px] lg:col-span-8 lg:h-[calc(100svh-7rem)] lg:min-h-[38rem]">
          <Photo name={product.slug} alt={product.alt} priority sizes="(min-width: 1024px) 66vw, 100vw" />
        </div>

        <div className="flex flex-col justify-between gap-10 lg:col-span-4">
          <div>
            <nav aria-label="Breadcrumb" className="text-ui text-umber">
              <Link to="/furniture" className="tap hover:text-char">
                Furniture
              </Link>
              <span aria-hidden className="mx-2">
                /
              </span>
              <Link to={`/furniture?category=${category.slug}`} className="tap hover:text-char">
                {category.label}
              </Link>
            </nav>
            <h1 className="mt-4 text-title">{product.name}</h1>
            <p className="mt-3 flex flex-wrap justify-between gap-x-6 text-name">
              <span className="text-umber">{product.kind}</span>
              <span className="font-medium tabular-nums">{money(product.price)}</span>
            </p>
            <p className="mt-6 text-lead">{product.description}</p>
          </div>

          <div>
            <fieldset>
              <legend className="mb-3 font-medium">
                {finishes[finish].name}
                {finish === product.finishes[0] && <span className="font-normal text-umber">, as pictured</span>}
              </legend>
              <div className="flex gap-2">
                {product.finishes.map((f) => (
                  <label
                    key={f}
                    title={finishes[f].name}
                    style={{ background: finishes[f].hex }}
                    className="relative h-16 flex-1 cursor-pointer rounded-[3px] border border-char/20 ring-offset-3 ring-offset-plaster transition-shadow duration-300 hover:ring-1 hover:ring-char/50 has-checked:ring-2 has-checked:ring-char has-focus-visible:outline-2 has-focus-visible:outline-offset-6 has-focus-visible:outline-rust"
                  >
                    <input type="radio" name="finish" value={f} checked={f === finish} onChange={() => choose(f)} className="sr-only" aria-label={finishes[f].name} />
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-7 grid gap-2.5">
              <button
                type="button"
                aria-pressed={!!saved}
                onClick={() => {
                  if (saved) remove(product.slug);
                  else save(product.slug, finish);
                  toast(saved ? `${product.name} removed from your shortlist` : `${product.name} in ${finishes[finish].name.toLowerCase()} added to your shortlist`);
                }}
                className="btn btn-main min-h-14"
              >
                <Bookmark className="h-5 w-5" fill={saved ? 'currentColor' : 'none'} strokeWidth={1.8} />
                {saved ? 'On your shortlist' : 'Add to shortlist'}
              </button>
              <Link to={`/visit?about=${product.slug}&finish=${finish}`} className="btn btn-line min-h-14">
                Enquire about {product.name}
              </Link>
            </div>

            <dl className="mt-8 border-b border-char/20">
              {[
                ['Size', `${dimensions(product)} (w × d × h)`],
                ['Made in', `${product.lead} weeks`],
                ['Construction', product.construction],
              ].map(([label, value]) => (
                <div key={label} className="grid grid-cols-[7.5rem_1fr] gap-4 border-t border-char/20 py-3">
                  <dt className="text-umber">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {product.category !== 'lighting' && (
        <div className="wrap">
          <FitChecker product={product} />
        </div>
      )}

      <section aria-labelledby="pairs-title" className="wrap py-20 lg:py-32">
        <h2 id="pairs-title" className="text-section">
          Good company
        </h2>
        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 lg:mt-12 lg:grid-cols-3 lg:gap-x-4">
          {pairsWith(product).map((p, i) => (
            <li key={p.slug} className={i === 2 ? 'hidden lg:block' : ''}>
              <ProductCard product={p} frame="aspect-[4/5]" />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
