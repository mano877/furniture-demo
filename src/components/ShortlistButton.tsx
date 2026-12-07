import { Bookmark } from 'lucide-react';
import { useShortlist } from '../context/ShortlistContext';
import { useToast } from '../context/ToastContext';
import type { Product } from '../data/catalog';

/** Round save button used on cards. */
export function ShortlistButton({ product, className = '' }: { product: Product; className?: string }) {
  const { has, save, remove } = useShortlist();
  const toast = useToast();
  const saved = has(product.slug);
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={`Shortlist ${product.name}`}
      onClick={() => {
        if (saved) remove(product.slug);
        else save(product.slug, product.finishes[0]);
        toast(saved ? `${product.name} removed from your shortlist` : `${product.name} added to your shortlist`);
      }}
      className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-300 ${saved ? 'bg-char text-oak-light' : 'bg-chalk/90 text-char hover:bg-char hover:text-chalk'} ${className}`}
    >
      <Bookmark className="h-[18px] w-[18px]" fill={saved ? 'currentColor' : 'none'} strokeWidth={1.8} />
    </button>
  );
}
