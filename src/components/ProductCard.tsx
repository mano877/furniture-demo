import { Link } from 'react-router-dom';
import { dimensions, type Product } from '../data/catalog';
import { money } from '../lib/format';
import { Photo } from './Photo';
import { ShortlistButton } from './ShortlistButton';

interface Props {
  product: Product;
  /** Tailwind height or aspect classes for the photograph. */
  frame?: string;
  sizes?: string;
  priority?: boolean;
}

export function ProductCard({ product, frame = 'aspect-[4/5]', sizes, priority }: Props) {
  return (
    <article className="group @container relative">
      <div className={`overflow-hidden rounded-[3px] bg-putty ${frame}`}>
        <Photo name={product.slug} alt={product.alt} sizes={sizes} priority={priority} className="transition-transform duration-[1.2s] ease-settle group-hover:scale-[1.04]" />
      </div>
      <div className="mt-3 flex flex-col gap-1 @min-[14rem]:flex-row @min-[14rem]:items-start @min-[14rem]:justify-between @min-[14rem]:gap-4">
        <div>
          <h3 className="text-name">
            <Link to={`/furniture/${product.slug}`} className="after:absolute after:inset-0">
              {product.name}
            </Link>
          </h3>
          <p className="mt-0.5 text-ui text-umber">{product.kind}</p>
        </div>
        <div className="@min-[14rem]:text-right">
          <p className="text-base leading-[1.4625rem] font-medium tabular-nums">{money(product.price)}</p>
          <p className="mt-0.5 hidden text-ui text-umber tabular-nums opacity-0 transition-opacity duration-300 group-focus-within:opacity-100 group-hover:opacity-100 lg:block">{dimensions(product)}</p>
        </div>
      </div>
      <ShortlistButton product={product} className="absolute top-3 right-3 z-10" />
    </article>
  );
}
