import { Search, Heart, ShoppingCart, User, ChevronDown, Menu, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import LoginModal from './LoginModel';
import CartDrawer from './CartDrawer';
import { useCart } from '../store/CartContext';
import { useFavorites } from '../store/FavoritesContext';
import { useAuth } from '../contexts/AuthContext';

const Header = () => {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartItems, getTotalPrice } = useCart();
  const { getTotalFavorites } = useFavorites();
  const { user, isAuthenticated, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <header className="bg-blue-600 text-white">
      {/* Top Bar */}
      <div className="bg-blue-700 py-1.5">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row justify-between items-center text-xs gap-2">
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6">
              <div className="flex items-center">
                <span>ENGLISH</span>
                <ChevronDown size={14} className="ml-1" />
              </div>
              <div className="flex items-center">
                <span>$ DOLLAR (US)</span>
                <ChevronDown size={14} className="ml-1" />
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6">
              {isAuthenticated && user ? (
                <span>WELCOME, {(user.name || user.username || user.email?.split('@')[0] || 'USER').toUpperCase()}!</span>
              ) : (
                <span>WELCOME TO OUR STORE!</span>
              )}
              <a href="#" className="hover:underline">BLOG</a>
              <a href="#" className="hover:underline">FAQ</a>
              <Link to="/contact" className="hover:underline">CONTACT US</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="text-2xl sm:text-3xl font-bold">kapee.</div>

            {/* Search Bar - Hidden on mobile */}
            <div className="hidden md:flex flex-1 max-w-2xl mx-8">
              <div className="flex w-full">
                <div className="relative flex-1">
                  <div className="relative flex items-center">
                    <select className="h-10 px-4 bg-white text-gray-700 border border-r-0 rounded-l-md focus:outline-none">
                      <option>All Categories</option>
                      <option>Men</option>
                      <option>Women</option>
                      <option>Accessories</option>
                    </select>
                    <input
                      type="text"
                      placeholder="Search for products, categories, brands, sku..."
                      className="flex-1 h-10 px-4 py-2 border-t border-b border-gray-300 focus:outline-none text-gray-700"
                    />
                  </div>
                </div>
                <button className="bg-yellow-500 text-white px-6 hover:bg-yellow-600">
                  <Search size={20} />
                </button>
              </div>
            </div>

            {/* User Actions */}
            <div className="flex items-center space-x-2 sm:space-x-6">
              {isAuthenticated && user ? (
                <div className="flex items-center space-x-4">
                  <Link to="/my-account" className="flex items-center hover:opacity-80">
                    <User size={20} className="mr-1" />
                    <span className="hidden sm:inline text-sm">Hello, {user.name || user.username || user.email?.split('@')[0] || 'User'}</span>
                  </Link>
                  <button onClick={handleLogout} className="flex items-center hover:opacity-80">
                    <LogOut size={20} className="mr-1" />
                    <span className="hidden sm:inline text-sm">SIGN OUT</span>
                  </button>
                </div>
              ) : (
                <button onClick={() => setIsLoginModalOpen(true)} className="flex items-center hover:opacity-80">
                  <User size={20} className="mr-1" />
                  <span className="hidden sm:inline text-sm">HELLO, SIGN IN</span>
                </button>
              )}
              <Link to="/favorites" className="flex items-center hover:opacity-80">
                <Heart size={20} className="mr-1" />
                <span className="text-sm">{getTotalFavorites()}</span>
              </Link>
              <button onClick={() => setIsCartDrawerOpen(true)} className="flex items-center hover:opacity-80">
                <ShoppingCart size={20} className="mr-1" />
                <div className="text-left">
                  <div className="text-sm">Cart</div>
                  <div className="text-xs">${getTotalPrice().toFixed(2)}</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white text-gray-800 border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <button className="bg-blue-600 text-white px-4 sm:px-6 py-3 font-medium flex items-center">
              <Menu size={18} className="mr-2" />
              <span className="hidden sm:inline">SHOP BY DEPARTMENT</span>
            </button>
            <nav className="hidden md:flex flex-1">
              <ul className="flex space-x-8">
                <li><Link to="/" className="py-3 px-2 font-medium hover:text-blue-600">HOME</Link></li>
                {isAuthenticated ? (
                  <>
                    <li><Link to="/category/men" className="py-3 px-2 font-medium hover:text-blue-600">SHOP</Link></li>
                    <li><Link to="/about" className="py-3 px-2 font-medium hover:text-blue-600">ABOUT</Link></li>
                    <li><Link to="/contact" className="py-3 px-2 font-medium hover:text-blue-600">CONTACT</Link></li>
                    <li><Link to="/cart" className="py-3 px-2 font-medium hover:text-blue-600">CART</Link></li>
                    <li><Link to="/favorites" className="py-3 px-2 font-medium hover:text-blue-600">FAVORITES</Link></li>
                    <li><Link to="/my-account" className="py-3 px-2 font-medium hover:text-blue-600">MY ACCOUNT</Link></li>
                  </>
                ) : (
                  <>
                    <li><button onClick={() => setIsLoginModalOpen(true)} className="py-3 px-2 font-medium text-gray-400 cursor-pointer hover:text-blue-600">SHOP</button></li>
                    <li><button onClick={() => setIsLoginModalOpen(true)} className="py-3 px-2 font-medium text-gray-400 cursor-pointer hover:text-blue-600">ABOUT</button></li>
                    <li><button onClick={() => setIsLoginModalOpen(true)} className="py-3 px-2 font-medium text-gray-400 cursor-pointer hover:text-blue-600">CONTACT</button></li>
                  </>
                )}
              </ul>
            </nav>
            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2"
            >
              <Menu size={24} />
            </button>
          </div>
          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden bg-white border-t">
              <ul className="flex flex-col">
                <li><Link to="/" className="py-3 px-4 font-medium hover:text-blue-600 block">HOME</Link></li>
                {isAuthenticated ? (
                  <>
                    <li><Link to="/category/men" className="py-3 px-4 font-medium hover:text-blue-600 block">SHOP</Link></li>
                    <li><Link to="/about" className="py-3 px-4 font-medium hover:text-blue-600 block">ABOUT</Link></li>
                    <li><Link to="/contact" className="py-3 px-4 font-medium hover:text-blue-600 block">CONTACT</Link></li>
                    <li><Link to="/cart" className="py-3 px-4 font-medium hover:text-blue-600 block">CART</Link></li>
                    <li><Link to="/favorites" className="py-3 px-4 font-medium hover:text-blue-600 block">FAVORITES</Link></li>
                    <li><Link to="/my-account" className="py-3 px-4 font-medium hover:text-blue-600 block">MY ACCOUNT</Link></li>
                  </>
                ) : (
                  <>
                    <li><button onClick={() => setIsLoginModalOpen(true)} className="py-3 px-4 font-medium text-gray-400 hover:text-blue-600 block w-full text-left">SHOP</button></li>
                    <li><button onClick={() => setIsLoginModalOpen(true)} className="py-3 px-4 font-medium text-gray-400 hover:text-blue-600 block w-full text-left">ABOUT</button></li>
                    <li><button onClick={() => setIsLoginModalOpen(true)} className="py-3 px-4 font-medium text-gray-400 hover:text-blue-600 block w-full text-left">CONTACT</button></li>
                  </>
                )}
              </ul>
            </div>
          )}
        </div>
      </div>
      
      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
      />
      
      <CartDrawer 
        isOpen={isCartDrawerOpen} 
        onClose={() => setIsCartDrawerOpen(false)}
      />
    </header>
  );
};

export default Header;
