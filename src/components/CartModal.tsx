import { X, ShoppingCart, Check } from 'lucide-react';
import { useCart } from '../store/CartContext';
import { Link } from 'react-router-dom';

const CartModal = () => {
  const { isCartModalOpen, lastAddedProduct, closeCartModal, getTotalItems, getTotalPrice } = useCart();

  if (!isCartModalOpen || !lastAddedProduct) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6 relative">
        <button
          onClick={closeCartModal}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X size={20} />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
            <Check className="w-5 h-5 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold">Added to Cart!</h3>
        </div>

        <div className="flex gap-4 mb-6">
          <img
            src={lastAddedProduct.image}
            alt={lastAddedProduct.name}
            className="w-16 h-16 object-cover rounded-lg"
          />
          <div className="flex-1">
            <h4 className="font-medium text-gray-900">{lastAddedProduct.name}</h4>
            <p className="text-sm text-gray-600">Quantity: {lastAddedProduct.quantity}</p>
            <p className="text-lg font-semibold text-blue-600">${lastAddedProduct.price}</p>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Cart Total ({getTotalItems()} items)</span>
            <span className="font-semibold">${getTotalPrice().toFixed(2)}</span>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={closeCartModal}
            className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Continue Shopping
          </button>
          <Link
            to="/cart"
            onClick={closeCartModal}
            className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
          >
            <ShoppingCart size={16} />
            View Cart
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CartModal;