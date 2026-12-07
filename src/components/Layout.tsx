import { Bookmark, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { navLinks, site } from '../config/site';
import { useShortlist } from '../context/ShortlistContext';
import { useToast } from '../context/ToastContext';
import { categories, rooms } from '../data/catalog';
import { Logo } from './Logo';
import { ScrollManager } from './ScrollManager';
import { Sheet } from './Sheet';

function Header() {
  const [open, setOpen] = useState(false);
  const { items } = useShortlist();
  const close = () => setOpen(false);
  return (
    <header className="sticky top-0 z-40 bg-plaster">
      <div className="wrap flex h-16 items-center justify-between gap-6 lg:h-[4.5rem]">
        <div className="flex items-center gap-14">
          <Logo />
          <nav aria-label="Main" className="hidden gap-8 md:flex">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) => `py-2 text-ui font-medium transition-colors hover:text-rust ${isActive ? 'underline decoration-oak decoration-2 underline-offset-8' : ''}`}
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2 sm:gap-5">
          <Link to="/shortlist" aria-label={`Shortlist, ${items.length} ${items.length === 1 ? 'piece' : 'pieces'}`} className="flex min-h-11 items-center gap-2 text-ui font-medium transition-colors hover:text-rust">
            <Bookmark className="h-5 w-5" fill={items.length ? 'currentColor' : 'none'} strokeWidth={1.8} />
            <span className="hidden sm:inline">Shortlist</span>
            <span className="tabular-nums">{items.length}</span>
          </Link>
          <Link to="/visit" className="btn btn-main hidden min-h-11 px-5 md:inline-flex">
            Book a visit
          </Link>
          <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" className="-mr-2.5 flex h-11 w-11 items-center justify-center md:hidden">
            <Menu className="h-6 w-6" strokeWidth={1.8} />
          </button>
        </div>
      </div>

      <Sheet open={open} onClose={close} label="Site menu">
        <div className="wrap flex h-16 shrink-0 items-center justify-between">
          <Logo onClick={close} />
          <button type="button" onClick={close} aria-label="Close menu" className="-mr-2.5 flex h-11 w-11 items-center justify-center">
            <X className="h-6 w-6" strokeWidth={1.8} />
          </button>
        </div>
        <nav aria-label="Mobile" className="wrap flex flex-1 flex-col justify-between gap-10 overflow-y-auto pt-8 pb-8">
          <ul className="text-[2.5rem] leading-tight font-medium tracking-[-0.04em]">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} onClick={close} className="block py-1.5 active:text-oak">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-2 gap-6 text-base">
            <ul>
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link to={`/furniture?category=${c.slug}`} onClick={close} className="block py-2 text-chalk/80">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul>
              {rooms.map((r) => (
                <li key={r.slug}>
                  <Link to={`/furniture?room=${r.slug}`} onClick={close} className="block py-2 text-chalk/80">
                    {r.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </Sheet>
    </header>
  );
}

function Footer() {
  const toast = useToast();
  const item = 'inline-block max-lg:py-2 transition-colors hover:text-oak-light';
  return (
    <footer className="overflow-hidden bg-char text-chalk/80">
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-10 pt-16 sm:gap-x-10 lg:grid-cols-[2fr_1fr_1fr_1.3fr_1fr] lg:pt-24">
        <div className="col-span-2 lg:col-span-1">
          <p className="max-w-sm text-panel font-medium text-chalk">Sit in it before you buy it. The kettle’s usually on.</p>
          <Link to="/visit" className="btn btn-oak mt-7">
            Book a visit
          </Link>
        </div>
        <nav aria-label="By type">
          <h2 className="text-base tracking-normal text-chalk">By type</h2>
          <ul className="mt-4 text-ui max-lg:mt-2 lg:space-y-2">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link to={`/furniture?category=${c.slug}`} className={item}>
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="By room">
          <h2 className="text-base tracking-normal text-chalk">By room</h2>
          <ul className="mt-4 text-ui max-lg:mt-2 lg:space-y-2">
            {rooms.map((r) => (
              <li key={r.slug}>
                <Link to={`/furniture?room=${r.slug}`} className={item}>
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="max-sm:col-span-2">
          <h2 className="text-base tracking-normal text-chalk">Showroom</h2>
          <address className="mt-4 space-y-2 text-ui not-italic">
            <p>
              {site.address[1]}, {site.address[2]}
            </p>
            <p>{site.phone}</p>
            <p>{site.email}</p>
          </address>
          <p className="mt-2 text-sm text-chalk/65">Placeholder details for this demo</p>
        </div>
        <div>
          <h2 className="text-base tracking-normal text-chalk">Follow</h2>
          <ul className="mt-4 text-ui max-lg:mt-2 lg:space-y-2">
            {site.socials.map((s) => (
              <li key={s}>
                <button type="button" className={item} onClick={() => toast(`Demo link: your ${s} page goes here`)}>
                  {s}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap mt-16 flex flex-wrap justify-between gap-x-10 gap-y-2 border-t border-chalk/15 py-6 text-sm text-chalk/70">
        <p>Oak & Form is a fictional brand. No orders are taken and no payments are processed.</p>
        <p>Demo website by EB Web Studio</p>
      </div>
    </footer>
  );
}

export function Layout() {
  const { pathname } = useLocation();
  return (
    <>
      <a href="#main" className="sr-only z-50 bg-char px-5 py-3 text-chalk focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <ScrollManager />
      <Header />
      <main id="main" key={pathname} className="animate-page">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
