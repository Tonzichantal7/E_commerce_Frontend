import { Star, Heart, ShoppingCart, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../store/FavoritesContext';
import { useCart } from '../store/CartContext';
import { useState, useEffect } from 'react';
import { productsApi, Product } from '../services/api';

const ProductShowcase = () => {
  const { addToFavorites, isFavorite } = useFavorites();
  const { addToCart } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        // Try to get featured products first
        let data = await productsApi.getFeatured();
        console.log('Fetched featured products:', data);
        
        // If no featured products, get all products and limit to 8
        if (!data || data.length === 0) {
          console.log('No featured products found, fetching all products');
          const allProducts = await productsApi.getAll();
          data = allProducts.slice(0, 8);
        }
        
        setProducts(data);
        setError(null);
      } catch (error) {
        console.error('Failed to fetch products:', error);
        setError('Failed to load products. Please try again later.');
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <section className="py-8 md:py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-4xl font-bold mb-2 md:mb-4">Featured Products</h2>
            <p className="text-gray-600 text-sm md:text-base">Loading products...</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i} className="bg-white rounded-lg overflow-hidden shadow-md animate-pulse">
                <div className="h-32 md:h-48 lg:h-64 bg-gray-300"></div>
                <div className="p-2 md:p-4">
                  <div className="h-3 md:h-4 bg-gray-300 rounded mb-2"></div>
                  <div className="h-3 md:h-4 bg-gray-300 rounded w-3/4"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-8 md:py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-2xl md:text-4xl font-bold mb-2 md:mb-4">Featured Products</h2>
            <p className="text-red-600 text-sm md:text-base">{error}</p>
          </div>
        </div>
      </section>
    );
  }

  if (products.length === 0) {
    return (
      <section className="py-8 md:py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-2xl md:text-4xl font-bold mb-2 md:mb-4">Featured Products</h2>
            <p className="text-gray-600 text-sm md:text-base">No products available at the moment.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-8 md:py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-4xl font-bold mb-2 md:mb-4">Featured Products</h2>
          <p className="text-gray-600 text-sm md:text-base">Check out our best products</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow group"
            >
              <div className="relative">
                {product.originalPrice && (
                  <span className="absolute top-2 left-2 px-2 py-1 rounded text-white text-xs font-bold bg-red-500 z-10">
                    SALE
                  </span>
                )}
                <div className="h-32 md:h-48 lg:h-64 bg-gray-100">
                  <img
                    src={product.images?.[0] || product.image || 'https://via.placeholder.com/300x300?text=No+Image'}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = 'https://via.placeholder.com/300x300?text=No+Image';
                    }}
                  />
                </div>
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all"></div>
              </div>

              <div className="p-2 md:p-4">
                <h3 className="font-semibold text-sm md:text-lg mb-1 md:mb-2 line-clamp-2">{product.name}</h3>
                
                <div className="flex items-center mb-1 md:mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={12}
                      className={`md:w-4 md:h-4 ${i < Math.floor(product.averageRating || product.rating || 0) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                    />
                  ))}
                  <span className="text-xs md:text-sm text-gray-600 ml-1 md:ml-2">({product.averageRating || product.rating || 0})</span>
                </div>

                <div className="flex items-center gap-1 md:gap-2 mb-2 md:mb-4">
                  <span className="text-lg md:text-2xl font-bold text-blue-600">
                    ${product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-xs md:text-sm text-gray-400 line-through">
                      ${product.originalPrice}
                    </span>
                  )}
                </div>

                <div className="flex gap-1 md:gap-2">
                  <button 
                    onClick={() => addToFavorites({
                      id: product.id.toString(),
                      name: product.name,
                      price: product.price.toString(),
                      image: product.images?.[0] || product.image || '',
                    })}
                    className={`flex-1 py-1.5 md:py-2 rounded hover:opacity-90 transition-opacity flex items-center justify-center text-white ${
                      isFavorite(product.id.toString()) ? 'bg-red-500' : 'bg-blue-600'
                    }`}
                  >
                    <Heart size={14} className={`md:w-4 md:h-4 ${isFavorite(product.id.toString()) ? 'fill-white' : ''}`} />
                  </button>
                  <button 
                    onClick={() => addToCart({
                      id: product.id.toString(),
                      productId: product.id.toString(),
                      name: product.name,
                      price: product.price,
                      image: product.images?.[0] || product.image || '',
                      quantity: 1
                    })}
                    className="flex-1 bg-blue-600 text-white py-1.5 md:py-2 rounded hover:opacity-90 transition-opacity flex items-center justify-center"
                  >
                    <ShoppingCart size={14} className="md:w-4 md:h-4" />
                  </button>
                  <button className="flex-1 bg-blue-600 text-white py-1.5 md:py-2 rounded hover:opacity-90 transition-opacity flex items-center justify-center">
                    <Link to={`/product/${product.id}`} className="flex items-center justify-center w-full h-full">
                      <Eye size={14} className="md:w-4 md:h-4" />
                    </Link>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;