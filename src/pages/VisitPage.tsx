import { useSearchParams } from 'react-router-dom';
import { EnquiryForm } from '../components/EnquiryForm';
import { Photo } from '../components/Photo';
import { site } from '../config/site';
import { findProduct, finishes } from '../data/catalog';
import { usePageTitle } from '../hooks/usePageTitle';

export function VisitPage() {
  usePageTitle('Visit and contact');
  const [params, setParams] = useSearchParams();
  const about = findProduct(params.get('about') ?? undefined);
  const finish = about?.finishes.find((f) => f === params.get('finish'));
  const mode = params.get('for') ?? (about ? 'question' : 'visit');
  const visiting = mode !== 'question';

  const tab = (value: string, label: string) => (
    <button
      type="button"
      aria-pressed={(value === 'visit') === visiting}
      onClick={() =>
        setParams(
          (prev) => {
            const next = new URLSearchParams(prev);
            next.set('for', value);
            return next;
          },
          { replace: true },
        )
      }
      className={`min-h-12 flex-1 rounded-[3px] px-5 text-ui font-medium transition-colors duration-300 ${(value === 'visit') === visiting ? 'bg-char text-chalk' : 'hover:bg-chalk'}`}
    >
      {label}
    </button>
  );

  return (
    <div className="wrap pt-6 pb-24 lg:pb-36">
      <h1 className="text-title">Come and sit down</h1>
      <div className="mt-10 grid gap-x-16 gap-y-14 lg:mt-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div role="group" aria-label="What would you like to do?" className="mb-8 flex gap-1 rounded-[5px] bg-putty p-1">
            {tab('visit', 'Book a visit')}
            {tab('question', 'Ask a question')}
          </div>
          <EnquiryForm
            key={visiting ? 'visit' : 'question'}
            needsDate={visiting}
            messageRequired={!visiting}
            submitLabel={visiting ? 'Request this day' : 'Send question'}
            initialMessage={about ? `I’m interested in the ${about.name} ${about.kind.toLowerCase()}${finish ? ` in ${finishes[finish].name.toLowerCase()}` : ''}. ` : ''}
          />
        </div>
        <aside className="lg:col-span-5">
          <div className="aspect-[4/3] overflow-hidden rounded-[3px] bg-putty">
            <Photo name="room-neutral" alt="Cream sofa, rounded armchair and woven mirrors in a light showroom setting" sizes="(min-width: 1024px) 40vw, 100vw" />
          </div>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <section>
              <h2 className="text-xl">Hours</h2>
              <dl className="mt-3 space-y-2.5">
                {site.hours.map((h) => (
                  <div key={h.days}>
                    <dt>{h.days}</dt>
                    <dd className="text-umber">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <section>
              <h2 className="text-xl">Showroom</h2>
              <address className="mt-3 not-italic">
                <p>{site.address[1]}</p>
                <p>{site.address[2]}</p>
                <p className="mt-3">{site.phone}</p>
                <p className="break-words">{site.email}</p>
              </address>
              <p className="mt-3 text-sm text-umber">Placeholders. A live site would show real details and a map.</p>
            </section>
          </div>
        </aside>
      </div>
    </div>
  );
}
