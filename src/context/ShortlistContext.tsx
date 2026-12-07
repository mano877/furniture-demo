import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { findProduct, type Finish, type Product } from '../data/catalog';

const KEY = 'oak-form-shortlist';

export interface Entry {
  slug: string;
  finish: Finish;
}

/** Saved lists can outlive the catalogue, so drop anything that no longer exists. */
export function parseShortlist(raw: string | null): Entry[] {
  try {
    const data: unknown = JSON.parse(raw ?? '[]');
    if (!Array.isArray(data)) return [];
    return data.filter((e): e is Entry => !!findProduct(e?.slug)?.finishes.includes(e.finish));
  } catch {
    return [];
  }
}

interface ShortlistValue {
  items: (Entry & { product: Product })[];
  total: number;
  has: (slug: string) => boolean;
  /** Adds a piece, or updates its finish if it is already listed. */
  save: (slug: string, finish: Finish) => void;
  remove: (slug: string) => void;
  clear: () => void;
}

const ShortlistContext = createContext<ShortlistValue | null>(null);

function load() {
  try {
    return parseShortlist(localStorage.getItem(KEY));
  } catch {
    return []; // storage can be blocked
  }
}

export function ShortlistProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<Entry[]>(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(entries));
    } catch {
      /* the list still works for this visit */
    }
  }, [entries]);

  const save = useCallback(
    (slug: string, finish: Finish) =>
      setEntries((list) => (list.some((e) => e.slug === slug) ? list.map((e) => (e.slug === slug ? { slug, finish } : e)) : [...list, { slug, finish }])),
    [],
  );
  const remove = useCallback((slug: string) => setEntries((list) => list.filter((e) => e.slug !== slug)), []);
  const clear = useCallback(() => setEntries([]), []);

  const value = useMemo(() => {
    const items = entries.map((e) => ({ ...e, product: findProduct(e.slug)! }));
    return {
      items,
      total: items.reduce((sum, i) => sum + i.product.price, 0),
      has: (slug: string) => entries.some((e) => e.slug === slug),
      save,
      remove,
      clear,
    };
  }, [entries, save, remove, clear]);

  return <ShortlistContext value={value}>{children}</ShortlistContext>;
}

export function useShortlist() {
  const value = useContext(ShortlistContext);
  if (!value) throw new Error('useShortlist must be used inside ShortlistProvider');
  return value;
}
