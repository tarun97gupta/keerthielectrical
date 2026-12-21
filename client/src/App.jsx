import { createBrowserRouter } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';

const page = (load) => async () => ({ Component: (await load()).default });

export const router = createBrowserRouter([
  {
    element: <Layout />,
    hydrateFallbackElement: <div className="app-boot" aria-busy="true" />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', lazy: page(() => import('./pages/About.jsx')) },
      { path: 'products', lazy: page(() => import('./pages/Products.jsx')) },
      { path: 'products/:slug', lazy: page(() => import('./pages/ProductDetail.jsx')) },
      { path: 'manufacturing', lazy: page(() => import('./pages/Manufacturing.jsx')) },
      { path: 'projects', lazy: page(() => import('./pages/Projects.jsx')) },
      { path: 'resources', lazy: page(() => import('./pages/Resources.jsx')) },
      { path: 'contact', lazy: page(() => import('./pages/Contact.jsx')) },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
