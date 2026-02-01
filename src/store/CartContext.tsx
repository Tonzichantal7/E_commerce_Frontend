import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { cartApi } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  size?: string;
  color?: string;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: CartItem) => Promise<void>;
  removeFromCart: (id: string) => Promise<void>;
  updateQuantity: (id: string, quantity: number) => Promise<void>;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
  isCartModalOpen: boolean;
  lastAddedProduct: CartItem | null;
  closeCartModal: () => void;
  loading: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartModalOpen, setIsCartModalOpen] = useState(false);
  const [lastAddedProduct, setLastAddedProduct] = useState<CartItem | null>(null);
  const [loading, setLoading] = useState(false);
  const { isAuthenticated } = useAuth();

  // Load cart from backend when user is authenticated
  useEffect(() => {
    if (isAuthenticated) {
      loadCart();
    } else {
      setCartItems([]);
    }
  }, [isAuthenticated]);

  const loadCart = async () => {
    try {
      setLoading(true);
      const backendCart = await cartApi.getCart();
      // Transform backend cart items to frontend format
      const transformedItems = backendCart.map(item => ({
        id: item.id,
        productId: item.productId,
        name: item.name,
        price: item.price,
        image: item.image,
        quantity: item.quantity,
        size: item.size,
        color: item.color
      }));
      setCartItems(transformedItems);
    } catch (error) {
      console.error('Failed to load cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (item: CartItem) => {
    try {
      setLoading(true);
      if (isAuthenticated) {
        await cartApi.addToCart(item.productId, item.quantity, item.size, item.color);
        await loadCart(); // Reload cart from backend
      } else {
        // Local cart for non-authenticated users
        setCartItems(prev => {
          const existingItem = prev.find(cartItem => cartItem.id === item.id);
          if (existingItem) {
            return prev.map(cartItem => 
              cartItem.id === item.id 
                ? { ...cartItem, quantity: cartItem.quantity + (item.quantity || 1) }
                : cartItem
            );
          }
          const newItem = { ...item, quantity: item.quantity || 1 };
          return [...prev, newItem];
        });
      }
      setLastAddedProduct(item);
      setIsCartModalOpen(true);
    } catch (error) {
      console.error('Failed to add to cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (id: string) => {
    try {
      setLoading(true);
      if (isAuthenticated) {
        await cartApi.removeFromCart(id);
        await loadCart();
      } else {
        setCartItems(prev => prev.filter(item => item.id !== id));
      }
    } catch (error) {
      console.error('Failed to remove from cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (id: string, quantity: number) => {
    if (quantity <= 0) {
      await removeFromCart(id);
      return;
    }
    
    try {
      setLoading(true);
      if (isAuthenticated) {
        await cartApi.updateQuantity(id, quantity);
        await loadCart();
      } else {
        setCartItems(prev => 
          prev.map(item => 
            item.id === id ? { ...item, quantity } : item
          )
        );
      }
    } catch (error) {
      console.error('Failed to update quantity:', error);
    } finally {
      setLoading(false);
    }
  };

  const clearCart = async () => {
    try {
      setLoading(true);
      if (isAuthenticated) {
        await cartApi.clearCart();
      }
      setCartItems([]);
    } catch (error) {
      console.error('Failed to clear cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const closeCartModal = () => {
    setIsCartModalOpen(false);
    setLastAddedProduct(null);
  };

  const value: CartContextType = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalPrice,
    getTotalItems,
    isCartModalOpen,
    lastAddedProduct,
    closeCartModal,
    loading,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
