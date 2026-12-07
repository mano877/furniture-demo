import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Photo } from '../components/Photo';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { RoomExplorer } from '../components/RoomExplorer';
import { dimensions, filterProducts, findProduct, finishes, products, rooms } from '../data/catalog';
import { usePageTitle } from '../hooks/usePageTitle';
import { money } from '../lib/format';

/** Four tall panels. Pointing at one opens it up and the others make room. */
function Rooms() {
  return (
    <section aria-labelledby="rooms-title" className="wrap pb-20 lg:pb-36">
      <h2 id="rooms-title" className="text-section">
        Start with the room
      </h2>
      <ul className="mt-8 flex flex-col gap-2 lg:mt-12 lg:h-[40rem] lg:flex-row">
        {rooms.map((r) => (
          <li key={r.slug} className="relative h-56 overflow-hidden rounded-[3px] bg-putty transition-[flex-grow] duration-700 ease-settle sm:h-72 lg:h-auto lg:flex-[1_1_0%] lg:focus-within:grow-[2.2] lg:hover:grow-[2.2]">
            <Link to={`/furniture?room=${r.slug}`} className="group absolute inset-0 text-chalk">
              <Photo name={r.image} alt="" sizes="(min-width: 1024px) 45vw, 100vw" style={{ objectPosition: r.focus }} />
              <span className="absolute inset-0 bg-gradient-to-t from-char/85 via-char/15 to-transparent" />
              <span className="absolute inset-x-5 bottom-5 lg:inset-x-6 lg:bottom-6">
                <span className="block text-panel font-medium">{r.label}</span>
                <span className="mt-1 block text-ui lg:w-80">
                  {filterProducts({ room: r.slug }).length} pieces
                  <span className="transition-opacity duration-500 lg:block lg:min-h-[2lh] lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100">
                    <span className="lg:hidden">. </span>
                    {r.line}
                  </span>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** One table, given the space of a magazine spread. */
function Feature() {
  const table = findProduct('refectory-table')!;
  return (
    <section aria-labelledby="feature-title" className="bg-chalk">
      <div className="grid lg:grid-cols-12">
        <div className="aspect-square lg:col-span-7 lg:aspect-auto lg:min-h-[52rem]">
          <Photo name={table.slug} alt={table.alt} sizes="(min-width: 1024px) 58vw, 100vw" className="object-[50%_80%]" />
        </div>
        <Reveal className="flex flex-col justify-between gap-12 px-4 py-12 sm:px-6 lg:col-span-5 lg:px-14 lg:py-20">
          <div>
            <h2 id="feature-title" className="text-section">
              Eight people, one&nbsp;table, no&nbsp;wobble
            </h2>
            <p className="mt-6 max-w-md text-lead text-umber">{table.description}</p>
          </div>
          <div>
            <ul aria-label="Available timbers" className="flex gap-2">
              {table.finishes.map((f) => (
                <li key={f} className="flex-1">
                  <span className="block h-20 rounded-[2px] border border-char/15" style={{ background: finishes[f].hex }} />
                  <span className="mt-2 block text-ui">{finishes[f].name}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-char/20 pt-6">
              <p>
                <span className="block text-name font-medium">
                  {table.name}, {money(table.price)}
                </span>
                <span className="text-umber tabular-nums">{dimensions(table)}</span>
              </p>
              <Link to={`/furniture/${table.slug}`} className="btn btn-main">
                See the table
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function NewPieces() {
  const rail = useRef<HTMLUListElement>(null);
  const slide = (direction: 1 | -1) => rail.current?.scrollBy({ left: direction * rail.current.clientWidth * 0.7, behavior: 'smooth' });
  const arrow = 'flex h-12 w-12 items-center justify-center rounded-[3px] border border-char/40 transition-colors duration-300 hover:bg-char hover:text-chalk';
  return (
    <section aria-labelledby="new-title" className="overflow-hidden py-20 lg:py-36">
      <div className="wrap flex items-end justify-between gap-6">
        <h2 id="new-title" className="text-section">
          Just out of the workshop
        </h2>
        <div className="hidden gap-2 sm:flex">
          <button type="button" onClick={() => slide(-1)} aria-label="Scroll back" className={arrow}>
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => slide(1)} aria-label="Scroll forward" className={arrow}>
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
      <ul ref={rail} className="no-scrollbar mt-8 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 sm:scroll-px-6 sm:px-6 lg:mt-12 lg:scroll-px-8 lg:gap-4 lg:px-8">
        {products
          .filter((p) => p.isNew)
          .map((p, i) => (
            <li key={p.slug} className={`shrink-0 snap-start ${i % 2 ? 'w-[68vw] sm:w-80 lg:w-[24rem]' : 'w-[82vw] sm:w-[30rem] lg:w-[38rem]'}`}>
              <ProductCard product={p} frame="h-80 lg:h-[30rem]" sizes="(min-width: 1024px) 40vw, 80vw" />
            </li>
          ))}
      </ul>
      <div className="wrap mt-10">
        <Link to="/furniture" className="btn btn-line">
          See all {products.length} pieces
        </Link>
      </div>
    </section>
  );
}

function Workshop() {
  return (
    <section aria-labelledby="workshop-title" className="relative isolate flex min-h-[38rem] items-end overflow-hidden bg-char text-chalk lg:min-h-[92svh]">
      <Photo name="workshop" alt="Traditional timber workshop with benches and hand tools in window light" sizes="100vw" className="absolute inset-0 -z-20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-char/95 via-char/35 to-transparent" />
      <Reveal className="wrap grid items-end gap-8 pt-40 pb-12 lg:grid-cols-12 lg:pb-16">
        <h2 id="workshop-title" className="text-section lg:col-span-8">
          Every piece is signed by whoever made it
        </h2>
        <div className="lg:col-span-4 lg:col-start-9">
          <p className="text-lead text-chalk/85">Look underneath. There’s a name, a date and a number you can call in twenty years when you want it refinished.</p>
          <Link to="/workshop" className="btn btn-oak mt-6">
            Inside the workshop
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

export function HomePage() {
  usePageTitle();
  return (
    <>
      <h1 className="wrap pt-3 pb-5 text-hero lg:pb-6 lg:whitespace-nowrap">Furniture that stays</h1>
      <RoomExplorer />
      <section className="wrap grid gap-x-8 gap-y-7 py-16 lg:grid-cols-12 lg:py-32">
        <p className="text-statement font-medium lg:col-span-8">
          We make sofas, tables and storage in solid timber, leather and wool. Simple enough to live with for decades, and built so you can.
        </p>
        <div className="flex flex-wrap content-end gap-3 lg:col-span-4 lg:justify-end">
          <Link to="/furniture" className="btn btn-main">
            Browse furniture
          </Link>
          <Link to="/visit" className="btn btn-line">
            Visit the showroom
          </Link>
        </div>
      </section>
      <Rooms />
      <Feature />
      <NewPieces />
      <Workshop />
    </>
  );
}
