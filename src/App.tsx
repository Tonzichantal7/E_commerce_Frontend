import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { CartProvider } from './store/CartContext';
import { FavoritesProvider } from './store/FavoritesContext';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import Favorites from './pages/Favorites';
import ProductPage from './pages/ProductPage';
import Products from './pages/Products';
import CategoryPage from './pages/CategoryPage';
import MyAccount from './pages/MyAccount';
import NotFound from './pages/NotFound';
import SignIn from './pages/SignIn';
import AdminDashboard from './pages/AdminDashboard';
import AdminOrders from './pages/AdminOrders';
import AdminProducts from './pages/AdminProducts';
import AdminCustomers from './pages/AdminCustomers';
import AdminCampaigns from './pages/AdminCampaigns';
import LoginModal from './components/LoginModel';
import CartModal from './components/CartModal';
import ErrorBoundary from './components/ErrorBoundary';
import ProtectedRoute from './components/ProtectedRoute';

const AppContent = () => {
  const { isAuthenticated, loading, user } = useAuth();
  const [showLoginModal, setShowLoginModal] = useState(false);

  // Debug logging
  console.log('AppContent - isAuthenticated:', isAuthenticated, 'loading:', loading, 'user:', user);

  useEffect(() => {
    if (!isAuthenticated && !loading) {
      // Only show login modal after 60 seconds for unauthenticated users
      // Don't show it immediately after failed login attempts
      const timer = setTimeout(() => {
        if (!isAuthenticated && !loading) {
          setShowLoginModal(true);
        }
      }, 60000); // 1 minute
      
      return () => clearTimeout(timer);
    } else {
      // User is authenticated, hide login modal
      setShowLoginModal(false);
    }
  }, [isAuthenticated, loading]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signin" element={!isAuthenticated ? <SignIn /> : <Navigate to="/" replace />} />
        <Route 
          path="/about" 
          element={
            <ProtectedRoute>
              <About />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/contact" 
          element={
            <ProtectedRoute>
              <Contact />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/product/:id" 
          element={
            <ProtectedRoute>
              <ProductPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/products" 
          element={
            <ProtectedRoute>
              <Products />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route 
          path="/admin/orders" 
          element={
            <ProtectedRoute>
              <AdminOrders />
            </ProtectedRoute>
          }
        />
        <Route 
          path="/admin/products" 
          element={
            <ProtectedRoute>
              <AdminProducts />
            </ProtectedRoute>
          }
        />
        <Route 
          path="/admin/customers" 
          element={
            <ProtectedRoute>
              <AdminCustomers />
            </ProtectedRoute>
          }
        />
        <Route 
          path="/admin/campaigns" 
          element={
            <ProtectedRoute>
              <AdminCampaigns />
            </ProtectedRoute>
          }
        />
        <Route path="/category/:categoryId" element={<CategoryPage />} />
        <Route 
          path="/cart" 
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/my-account" 
          element={
            <ProtectedRoute>
              <MyAccount />
            </ProtectedRoute>
          } 
        />
        <Route path="*" element={isAuthenticated ? <NotFound /> : <Navigate to="/" replace />} />
      </Routes>
      <LoginModal 
        isOpen={showLoginModal && !isAuthenticated} 
        onClose={() => setShowLoginModal(false)}
      />
      <CartModal />
    </>
  );
};

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <AuthProvider>
          <CartProvider>
            <FavoritesProvider>
              <AppContent />
            </FavoritesProvider>
          </CartProvider>
        </AuthProvider>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
