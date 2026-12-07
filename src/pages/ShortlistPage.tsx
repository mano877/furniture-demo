import { X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EnquiryForm } from '../components/EnquiryForm';
import { Photo } from '../components/Photo';
import { useShortlist } from '../context/ShortlistContext';
import { dimensions, finishes } from '../data/catalog';
import { usePageTitle } from '../hooks/usePageTitle';
import { money } from '../lib/format';

export function ShortlistPage() {
  usePageTitle('Shortlist');
  const { items, total, remove, clear } = useShortlist();

  if (items.length === 0) {
    return (
      <div className="wrap py-16 lg:py-28">
        <h1 className="max-w-5xl text-title">An empty room, full of promise</h1>
        <p className="mt-6 max-w-md text-lead text-umber">Save pieces as you browse and they’ll gather here, with sizes and a running total.</p>
        <Link to="/furniture" className="btn btn-main mt-8">
          Browse furniture
        </Link>
      </div>
    );
  }

  const summary = (
    <ul className="space-y-1.5">
      {items.map((i) => (
        <li key={i.slug} className="flex justify-between gap-4">
          <span>
            {i.product.name}, {finishes[i.finish].name.toLowerCase()}
          </span>
          <span className="tabular-nums">{money(i.product.price)}</span>
        </li>
      ))}
      <li className="flex justify-between gap-4 pt-2 font-medium">
        <span>Guide total</span>
        <span className="tabular-nums">{money(total)}</span>
      </li>
    </ul>
  );

  return (
    <div className="wrap pt-6 pb-24 lg:pb-36">
      <h1 className="text-title">Shortlist</h1>
      <div className="mt-10 grid gap-x-16 gap-y-14 lg:mt-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ul className="border-b border-char/20">
            {items.map(({ product: p, finish }) => (
              <li key={p.slug} className="grid grid-cols-[6rem_1fr_auto] items-center gap-4 border-t border-char/20 py-4 sm:grid-cols-[9rem_1fr_auto] sm:gap-6">
                <Link to={`/furniture/${p.slug}`} tabIndex={-1} aria-hidden className="h-24 overflow-hidden rounded-[3px] bg-putty sm:h-28">
                  <Photo name={p.slug} alt="" sizes="144px" />
                </Link>
                <div>
                  <Link to={`/furniture/${p.slug}`} className="tap text-name font-medium hover:text-rust">
                    {p.name}
                  </Link>
                  <p className="text-ui text-umber">
                    {p.kind}, {finishes[finish].name.toLowerCase()}
                  </p>
                  <p className="hidden text-ui text-umber tabular-nums sm:block">{dimensions(p)}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <button type="button" onClick={() => remove(p.slug)} aria-label={`Remove ${p.name}`} className="-mr-2.5 flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-putty">
                    <X className="h-5 w-5" strokeWidth={1.8} />
                  </button>
                  <span className="font-medium tabular-nums">{money(p.price)}</span>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap items-baseline justify-between gap-4">
            <button type="button" onClick={clear} className="link">
              Clear the list
            </button>
            <p className="text-panel font-medium tabular-nums">
              <span className="mr-3 text-base font-normal tracking-normal text-umber">Guide total</span>
              {money(total)}
            </p>
          </div>
        </div>
        <section aria-labelledby="quote-title" className="lg:col-span-5">
          <h2 id="quote-title" className="text-panel">
            Get a quote for the lot
          </h2>
          <p className="mt-3 mb-7 text-umber">We’ll check timings, send swatches and work out delivery. No payment is taken online.</p>
          <EnquiryForm submitLabel="Request a quote" summary={summary} />
        </section>
      </div>
    </div>
  );
}
