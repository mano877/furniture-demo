import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ShortlistProvider } from './context/ShortlistContext';
import { ToastProvider } from './context/ToastContext';
import { CataloguePage } from './pages/CataloguePage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProductPage } from './pages/ProductPage';
import { ShortlistPage } from './pages/ShortlistPage';
import { VisitPage } from './pages/VisitPage';
import { WorkshopPage } from './pages/WorkshopPage';

export function App() {
  return (
    <ToastProvider>
      <ShortlistProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="furniture" element={<CataloguePage />} />
            <Route path="furniture/:slug" element={<ProductPage />} />
            <Route path="workshop" element={<WorkshopPage />} />
            <Route path="visit" element={<VisitPage />} />
            <Route path="shortlist" element={<ShortlistPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </ShortlistProvider>
    </ToastProvider>
  );
}
