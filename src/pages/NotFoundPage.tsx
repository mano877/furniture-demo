import { Link } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';

export function NotFoundPage() {
  usePageTitle('Page not found');
  return (
    <div className="wrap py-20 lg:py-36">
      <h1 className="max-w-5xl text-title">Nothing in this corner</h1>
      <p className="mt-6 max-w-md text-lead text-umber">That page has moved or never existed. The furniture is all still here.</p>
      <Link to="/furniture" className="btn btn-main mt-8">
        Browse furniture
      </Link>
    </div>
  );
}
