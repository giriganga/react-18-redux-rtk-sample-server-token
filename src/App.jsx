import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import ErrorBoundary from './components/ErrorBoundary';
import Layout from './components/Layout';
import Login from './pages/Login';
import Unauthorized from './pages/Unauthorized';

// Lazy-loaded feature pages
const BranchesList = lazy(() => import('./features/branches/BranchesList'));
const ProductsList = lazy(() => import('./features/products/ProductsList'));
const FactoryDashboard = lazy(() => import('./features/factory/FactoryDashboard'));

export default function App() {
  return (
    <Router>
      <ErrorBoundary>
        <Layout>
          <Suspense fallback={<div>Loading...</div>}>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/unauthorized" element={<Unauthorized />} />

              <Route
                path="/branches"
                element={
                  <ProtectedRoute roles={['admin']}>
                    <BranchesList />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/products"
                element={
                  <ProtectedRoute roles={['admin', 'manager']}>
                    <ProductsList />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/factory"
                element={
                  <ProtectedRoute roles={['admin', 'manager', 'staff']}>
                    <FactoryDashboard />
                  </ProtectedRoute>
                }
              />

              <Route path="/" element={<Login />} />
            </Routes>
          </Suspense>
        </Layout>
      </ErrorBoundary>
    </Router>
  );
}
