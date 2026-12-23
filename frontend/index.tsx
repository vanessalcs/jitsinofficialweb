import './index.css';
import './vertex-ai-proxy-interceptor.js';
import React, { Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// The staff admin area lives at /admin and is loaded on demand, so the public site's download size is unchanged.
const AdminApp = React.lazy(() => import('./components/admin/AdminApp'));
const LandingPage = React.lazy(() => import('./components/LandingPage'));
const isLandingRoute = window.location.pathname === '/landing' || window.location.pathname.startsWith('/landing/');
const isAdminRoute = window.location.pathname === '/admin' || window.location.pathname.startsWith('/admin/');

const normalizedPath = window.location.pathname.replace(/\/+$/, '');
const SITE_PAGES = { '/about': 'about', '/organization': 'organization', '/admission': 'admission', '/calendar': 'calendar' } as const;
const sitePage = SITE_PAGES[normalizedPath as keyof typeof SITE_PAGES] ?? 'home';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Could not find root element to mount to');
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    {isLandingRoute ? (
      <Suspense fallback={<div style={{ padding: 40, textAlign: 'center', color: '#78716c' }}>载入中…</div>}>
        <LandingPage />
      </Suspense>
    ) : isAdminRoute ? (
      <Suspense fallback={<div style={{ padding: 40, textAlign: 'center', color: '#78716c' }}>载入中…</div>}>
        <AdminApp />
      </Suspense>
    ) : (
      <App page={sitePage} />
    )}
  </React.StrictMode>
);
