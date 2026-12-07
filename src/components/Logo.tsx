import { Link } from 'react-router-dom';
import { site } from '../config/site';

/** A squared O: a charcoal frame closed by a timber rail. */
export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/" onClick={onClick} aria-label={`${site.name} home`} className="group tap flex items-center gap-2.5">
      <svg viewBox="0 0 20 22" aria-hidden className="h-5 w-[18px] overflow-visible">
        <path d="M0 5h5v12h10V5h5v17H0z" fill="currentColor" />
        <path d="M0 0h20v5H0z" className="fill-oak transition-transform duration-500 ease-settle group-hover:-translate-y-0.5" />
      </svg>
      <span className="text-[1.3125rem] leading-none font-semibold tracking-[-0.04em]">{site.name}</span>
    </Link>
  );
}
