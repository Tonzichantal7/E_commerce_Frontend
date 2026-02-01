import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Star, Heart, ShoppingCart, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { productsApi, categoriesApi, Product, Category } from '../services/api';
import { useFavorites } from '../store/FavoritesContext';
import { useCart } from '../store/CartContext';

const CategoryPage = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [products, setProducts] = useState<Product[]>([]);
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { addToFavorites, isFavorite } = useFavorites();
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchCategoryAndProducts = async () => {
      if (!categoryId) return;
      
      try {
        setLoading(true);
        setError(null);
        
        // Get all categories to find the matching one
        const categories = await categoriesApi.getAll();
        const matchedCategory = categories.find(
          cat => cat.id === categoryId
        );
        
        if (!matchedCategory) {
          setError('Category not found');
          return;
        }
        
        setCategory(matchedCategory);
        
        // Get products by category ID
        const categoryProducts = await productsApi.getByCategory(categoryId);
        setProducts(categoryProducts);
        
      } catch (error) {
        console.error('Failed to fetch category products:', error);
        setError('Failed to load products for this category');
      } finally {
        setLoading(false);
      }
    };

    fetchCategoryAndProducts();
  }, [categoryId]);

  if (loading) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="py-8">
          <div className="container mx-auto px-4">
            <div className="text-center mb-8">
              <div className="h-8 bg-gray-300 animate-pulse rounded w-64 mx-auto mb-4"></div>
              <div className="h-4 bg-gray-300 animate-pulse rounded w-48 mx-auto"></div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {Array.from({ length: 8 }, (_, i) => (
                <div key={i} className="bg-white rounded-lg overflow-hidden shadow-md animate-pulse">
                  <div className="h-48 bg-gray-300"></div>
                  <div className="p-4">
                    <div className="h-4 bg-gray-300 rounded mb-2"></div>
                    <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="py-8">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <h1 className="text-3xl font-bold mb-4">Category Not Found</h1>
              <p className="text-red-600 mb-4">{error}</p>
              <Link to="/" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
                Back to Home
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="py-8">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              {category?.name || 'Category'}
            </h1>
            {category?.description && (
              <p className="text-gray-600 text-lg">{category.description}</p>
            )}
            <p className="text-gray-500 mt-2">
              {products.length} product{products.length !== 1 ? 's' : ''} found
            </p>
          </div>

          {products.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg mb-4">
                No products found in this category.
              </p>
              <Link to="/" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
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
                    <div className="h-48 lg:h-64 bg-gray-100">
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

                  <div className="p-4">
                    <h3 className="font-semibold text-lg mb-2 line-clamp-2">{product.name}</h3>
                    
                    <div className="flex items-center mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className={`${i < Math.floor(product.averageRating || product.rating || 0) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                        />
                      ))}
                      <span className="text-sm text-gray-600 ml-2">({product.averageRating || product.rating || 0})</span>
                    </div>

                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-2xl font-bold text-blue-600">
                        ${product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-400 line-through">
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <button 
                        onClick={() => addToFavorites({
                          id: product.id.toString(),
                          name: product.name,
                          price: product.price.toString(),
                          image: product.images?.[0] || product.image || '',
                        })}
                        className={`flex-1 py-2 rounded hover:opacity-90 transition-opacity flex items-center justify-center text-white ${
                          isFavorite(product.id.toString()) ? 'bg-red-500' : 'bg-blue-600'
                        }`}
                      >
                        <Heart size={16} className={isFavorite(product.id.toString()) ? 'fill-white' : ''} />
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
                        className="flex-1 bg-blue-600 text-white py-2 rounded hover:opacity-90 transition-opacity flex items-center justify-center"
                      >
                        <ShoppingCart size={16} />
                      </button>
                      <button className="flex-1 bg-blue-600 text-white py-2 rounded hover:opacity-90 transition-opacity flex items-center justify-center">
                        <Link to={`/product/${product.id}`} className="flex items-center justify-center w-full h-full">
                          <Eye size={16} />
                        </Link>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CategoryPage;