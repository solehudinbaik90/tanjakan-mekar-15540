import { Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { pages } from '@/pages';
import { BareLayout, MainLayout } from '@/layout';
import { ErrorBoundary, NotFound, PageLoader } from '@/components/common';
import { useScrollToTop } from '@/hooks';
import './App.css';

export default function App() {
  useScrollToTop();
  const withLayout = (layout) => pages.filter((p) => p.layout === layout);

  return (
    <ErrorBoundary>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<MainLayout />}>
            {withLayout('main').map(({ path, Component }) => (
              <Route key={path} path={path} element={<Component />} />
            ))}
            <Route path="*" element={<NotFound />} />
          </Route>
          <Route element={<BareLayout />}>
            {withLayout('bare').map(({ path, Component }) => (
              <Route key={path} path={path} element={<Component />} />
            ))}
          </Route>
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}
