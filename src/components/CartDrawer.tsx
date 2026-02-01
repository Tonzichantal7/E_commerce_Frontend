import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, ChevronLeft } from 'lucide-react';
import { useCart } from '../store/CartContext';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, getTotalItems, getTotalPrice } = useCart();

  const handleViewCart = () => {
    onClose();
    navigate('/cart');
  };

  const handleContinueShopping = () => {
    onClose();
    navigate('/shop'); // Redirects to your shop page
  };

  return (
    <>
      {/* 1. Backdrop Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 z-[60] transition-opacity duration-300 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={onClose}
      />

      {/* 2. Side Drawer Panel */}
      <div className={`fixed inset-y-0 right-0 z-[70] w-full max-w-[400px] bg-white shadow-2xl transform transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        
        {/* Blue Header Section */}
        <div className="bg-[#2b78ef] p-4 flex items-center text-white">
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-full transition">
            <ChevronLeft size={24} />
          </button>
          <h2 className="flex-1 text-center font-bold tracking-[0.1em] text-sm uppercase">
            My Cart
          </h2>
        </div>

        {/* Content - Empty or With Items */}
        {cartItems.length === 0 ? (
          /* Empty State Content */
          <div className="flex flex-col items-center justify-center h-[70vh] px-8 text-center">
            <div className="mb-6 text-gray-400">
               <ShoppingBag size={120} strokeWidth={1} />
            </div>
            
            <p className="text-[#333] font-semibold mb-8 uppercase text-xs tracking-wider">
              Shopping Cart is Empty!
            </p>

            <button 
              onClick={handleContinueShopping}
              className="bg-[#2b78ef] text-white px-8 py-4 rounded-sm text-xs font-bold uppercase hover:bg-blue-700 transition-all w-full shadow-md"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          /* Cart with Items */
          <div className="flex flex-col h-[calc(100vh-80px)]">
            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-4">
              {cartItems.map((item, index) => (
                <div key={index} className="flex gap-3 border-b pb-4 mb-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h4 className="font-medium text-sm mb-1">{item.name}</h4>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">${item.price.toFixed(2)} each</span>
                      <span className="text-sm font-medium">Qty: {item.quantity}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-blue-600">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                      <button
                        onClick={() => removeFromCart(item.id.toString())}
                        className="text-red-500 hover:text-red-700 text-sm"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Cart Summary */}
            <div className="p-4 border-t bg-gray-50">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Subtotal ({getTotalItems()} items):</span>
                <span className="font-bold text-lg">${getTotalPrice().toFixed(2)}</span>
              </div>
              <p className="text-xs text-gray-500 mb-4">Shipping and taxes calculated at checkout</p>
            </div>
            
            {/* Action Buttons */}
            <div className="p-4 border-t space-y-3">
              <button 
                onClick={handleViewCart}
                className="bg-[#2b78ef] text-white px-8 py-4 rounded-sm text-xs font-bold uppercase hover:bg-blue-700 transition-all w-full shadow-md"
              >
                View Cart (${getTotalPrice().toFixed(2)})
              </button>
              
              <button 
                onClick={handleContinueShopping}
                className="bg-gray-100 text-gray-700 px-8 py-4 rounded-sm text-xs font-bold uppercase hover:bg-gray-200 transition-all w-full"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;