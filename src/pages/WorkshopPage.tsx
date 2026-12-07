import { Link } from 'react-router-dom';
import { Photo } from '../components/Photo';
import { Reveal } from '../components/Reveal';
import { finishes, type Finish } from '../data/catalog';
import { usePageTitle } from '../hooks/usePageTitle';

const materials: { finish: Finish; note: string }[] = [
  { finish: 'oak', note: 'Pale, tough and open-grained. Deepens to honey over a few years.' },
  { finish: 'walnut', note: 'Softer underhand, with a grain worth staring at. Lightens gently in sun.' },
  { finish: 'reclaimed', note: 'From barns, mills and boatyards. Nail holes are filled, never hidden.' },
  { finish: 'tanLeather', note: 'Full-grain and barely finished, so it marks, softens and shines with use.' },
  { finish: 'greyWool', note: 'Hard-wearing, naturally flame-resistant and forgiving of red wine.' },
];

export function WorkshopPage() {
  usePageTitle('Workshop');
  return (
    <>
      <section className="wrap pt-6">
        <h1 className="max-w-[12ch] text-title">We’d rather make it once</h1>
      </section>
      <div className="mt-10 h-[60svh] lg:mt-14 lg:h-[88svh]">
        <Photo name="workshop" alt="Timber workshop with benches, saws and planes lit by a window" priority sizes="100vw" />
      </div>

      <section className="wrap grid gap-x-8 gap-y-10 py-20 lg:grid-cols-12 lg:py-36">
        <Reveal className="lg:col-span-7">
          <p className="text-statement font-medium">
            Oak & Form started with a chair we kept repairing for a neighbour. On the fourth visit we offered to build one that wouldn’t come back.
          </p>
        </Reveal>
        <Reveal delay={100} className="space-y-5 text-lead text-umber lg:col-span-4 lg:col-start-9">
          <p>That chair is still in their kitchen. The idea stuck too: draw less, choose better timber, and join it so it can be taken apart and mended.</p>
          <p>Today eleven of us work from an old boat shed. We make to order, so nothing sits in a warehouse and nothing is made that nobody wanted.</p>
        </Reveal>
      </section>

      <section aria-labelledby="repair-title" className="grid bg-char text-chalk lg:grid-cols-2">
        <div className="aspect-[4/3] lg:aspect-auto lg:min-h-[44rem]">
          <Photo name="chisel" alt="Hands carving pale timber with a chisel" sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
        <Reveal className="flex flex-col justify-center px-4 py-14 sm:px-6 lg:px-16">
          <h2 id="repair-title" className="text-section">
            Repairs for as long as we’re around
          </h2>
          <p className="mt-6 max-w-lg text-lead text-chalk/85">
            Joints can be re-glued, tops re-oiled and covers replaced. Bring a piece back at any age and we’ll quote for the work, not for a new one.
          </p>
          <Link to="/visit?for=question" className="btn btn-oak mt-8 self-start">
            Ask about a repair
          </Link>
        </Reveal>
      </section>

      <section aria-labelledby="materials-title" className="wrap py-20 lg:py-36">
        <h2 id="materials-title" className="text-section">
          What it’s made of
        </h2>
        <ul className="mt-10 lg:mt-14">
          {materials.map(({ finish, note }) => (
            <Reveal as="li" key={finish} className="group grid grid-cols-[5rem_1fr] items-center gap-x-6 gap-y-1 border-t border-char/20 py-4 last:border-b lg:grid-cols-[16rem_1fr_1.4fr] lg:gap-x-10">
              <span className="row-span-2 h-20 rounded-[3px] transition-[scale] duration-700 ease-settle group-hover:scale-x-105 lg:row-span-1 lg:h-24" style={{ background: finishes[finish].hex }} />
              <h3 className="self-end text-name lg:self-center lg:text-xl">{finishes[finish].name}</h3>
              <p className="self-start text-umber lg:self-center">{note}</p>
            </Reveal>
          ))}
        </ul>
        <Link to="/furniture" className="btn btn-main mt-12">
          Browse furniture
        </Link>
      </section>
    </>
  );
}
