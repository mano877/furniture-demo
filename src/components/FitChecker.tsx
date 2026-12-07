import { Check, TriangleAlert, X } from 'lucide-react';
import { useId, useState } from 'react';
import type { Product } from '../data/catalog';
import { checkFit } from '../lib/fit';

const clean = (value: string) => {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 && n <= 600 ? n : undefined;
};

/** "Will it fit?" Draws the piece against the visitor's wall, to scale. */
export function FitChecker({ product }: { product: Product }) {
  const { w, h } = product.size;
  const [wallText, setWallText] = useState(String(Math.ceil((w * 1.35) / 6) * 6));
  const [doorText, setDoorText] = useState('');
  const ids = useId();
  const wall = clean(wallText);
  const door = clean(doorText);
  const result = wall ? checkFit(product.size, wall, door) : null;

  // Everything below is drawn in inches. A 66 inch figure gives the eye a reference.
  const span = Math.max(wall ?? w, w) + 34;
  const ceiling = Math.max(h, 72) + 8;
  const left = ((wall ?? w) - w) / 2;
  const offset = Math.max(0, -left);

  const Icon = result?.wall === 'fits' ? Check : result?.wall === 'tight' ? TriangleAlert : X;
  const message = !result
    ? 'Enter a wall width between 1 and 600 inches.'
    : result.wall === 'no'
      ? `Too wide by ${Math.round(-result.spare * 10) / 10} inches.`
      : result.wall === 'tight'
        ? `It fits, but with only ${Math.round(result.spare * 10) / 10} inches to spare it will feel squeezed.`
        : `It fits, with ${Math.round((result.spare / 2) * 10) / 10} inches clear on each side.`;

  return (
    <section aria-labelledby={`${ids}-title`} className="rounded-[3px] bg-chalk p-5 sm:p-8 lg:p-12">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-16">
        <div>
          <h2 id={`${ids}-title`} className="text-panel">
            Will it fit?
          </h2>
          <p className="mt-3 text-umber">Measure your wall and the narrowest door on the way in. We’ll do the rest.</p>
          <div className="mt-7 grid grid-cols-2 gap-4">
            <div>
              <label htmlFor={`${ids}-wall`} className="mb-1.5 block text-ui font-medium">
                Wall, inches
              </label>
              <input id={`${ids}-wall`} type="number" inputMode="decimal" min={1} max={600} value={wallText} onChange={(e) => setWallText(e.target.value)} className="field" aria-invalid={!wall} />
            </div>
            <div>
              <label htmlFor={`${ids}-door`} className="mb-1.5 block text-ui font-medium">
                Door, inches
              </label>
              <input id={`${ids}-door`} type="number" inputMode="decimal" min={1} value={doorText} placeholder="Optional" onChange={(e) => setDoorText(e.target.value)} className="field" />
            </div>
          </div>
          <div role="status" className="mt-6 space-y-2 font-medium">
            <p className={`flex gap-2.5 ${!result || result.wall === 'no' ? 'text-rust' : ''}`}>
              <Icon aria-hidden className="mt-0.5 h-5 w-5 shrink-0" />
              {message}
            </p>
            {result && result.door !== 'unknown' && (
              <p className={`flex gap-2.5 ${result.door === 'no' ? 'text-rust' : ''}`}>
                {result.door === 'fits' ? <Check aria-hidden className="mt-0.5 h-5 w-5 shrink-0" /> : <X aria-hidden className="mt-0.5 h-5 w-5 shrink-0" />}
                {result.door === 'fits' ? 'It should go through that door.' : 'It won’t go through that door in one piece. Ask us about split delivery.'}
              </p>
            )}
          </div>
        </div>

        <svg viewBox={`-2 0 ${span + offset + 4} ${ceiling + 14}`} role="img" aria-label={`Scale drawing: ${product.name}, ${w} inches wide, against a ${wall ?? w} inch wall`} className="max-h-[26rem] w-full self-end">
          <g transform={`translate(${offset} 0)`}>
            <rect x={0} y={0} width={wall ?? w} height={ceiling} className="fill-plaster" />
            <rect
              x={left}
              y={ceiling - h}
              width={w}
              height={h}
              rx={1}
              className={`transition-[fill] duration-300 ${result?.wall === 'no' ? 'fill-rust' : 'fill-oak'}`}
            />
            {/* Person for scale, 66 inches tall, standing beside the wall. */}
            <g className="fill-char/75" transform={`translate(${Math.max(wall ?? w, left + w) + 8} ${ceiling - 66})`}>
              <circle cx={8} cy={5} r={4.6} />
              <path d="M2 14q0-3 3-3h6q3 0 3 3v22h-2.5V18h-.6v48H8.5V40h-1v26H5.1V18h-.6v18H2z" />
            </g>
            <line x1={-2} x2={span - 2} y1={ceiling} y2={ceiling} className="stroke-char" strokeWidth={0.6} />
            <g className="stroke-char" strokeWidth={0.4}>
              <line x1={left} x2={left + w} y1={ceiling + 5} y2={ceiling + 5} />
              <line x1={left} x2={left} y1={ceiling + 3.5} y2={ceiling + 6.5} />
              <line x1={left + w} x2={left + w} y1={ceiling + 3.5} y2={ceiling + 6.5} />
            </g>
            <text x={left + w / 2} y={ceiling + 12} textAnchor="middle" fontSize={Math.max(4.5, span / 34)} className="fill-char font-medium">
              {w} in
            </text>
          </g>
        </svg>
      </div>
    </section>
  );
}
