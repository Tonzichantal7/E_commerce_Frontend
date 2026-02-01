import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Heart, Share2, ShoppingCart, Star, ArrowLeft
} from 'lucide-react';
import { Layout } from '../components/layout';
import { useCart } from '../store/CartContext';
import { useFavorites } from '../store/FavoritesContext';
import { productsApi, Product } from '../services/api';

const ProductPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { addToFavorites, isFavorite } = useFavorites();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'additional' | 'reviews'>('description');

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        const data = await productsApi.getById(id);
        setProduct(data);
        setSelectedColor(data.colors?.[0] || '');
        setSelectedSize(data.sizes?.[0] || '');
        setError(null);
      } catch (error) {
        console.error('Failed to fetch product:', error);
        setError('Failed to load product');
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart({
      id: product.id.toString(),
      productId: product.id.toString(),
      name: product.name,
      price: product.price,
      image: product.images?.[0] || product.image || '',
      quantity: quantity,
      size: selectedSize,
      color: selectedColor
    });
  };

  const handleAddToFavorites = () => {
    if (!product) return;
    addToFavorites({
      id: product.id.toString(),
      name: product.name,
      price: product.price.toString(),
      image: product.images?.[0] || product.image || '',
    });
  };

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen bg-white flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading product...</p>
          </div>
        </div>
      </Layout>
    );
  }

  if (error || !product) {
    return (
      <Layout>
        <div className="min-h-screen bg-white flex items-center justify-center">
          <div className="text-center">
            <p className="text-red-600 mb-4">{error || 'Product not found'}</p>
            <button 
              onClick={() => navigate('/category/men')}
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
            >
              Back to Shop
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-8">
          {/* Back Button */}
          <button 
            onClick={() => navigate(-1)} 
            className="mb-4 flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <ArrowLeft size={16} />
            Back
          </button>

          {/* Breadcrumbs */}
          <div className="mb-6 text-sm text-gray-600">
            <Link to="/" className="hover:text-blue-600">Home</Link> / 
            <Link to="/category/men" className="hover:text-blue-600"> Shop</Link> / 
            <span className="text-gray-900">{product.name}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="relative h-[500px] bg-gray-100 rounded-lg overflow-hidden">
                <img 
                  src={product.images?.[0] || product.image || 'https://via.placeholder.com/500x500?text=No+Image'} 
                  alt={product.name} 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://via.placeholder.com/500x500?text=No+Image';
                  }}
                />
              </div>
              {product.images && product.images.length > 1 && (
                <div className="flex gap-2">
                  {product.images.slice(0, 4).map((img, index) => (
                    <img 
                      key={index}
                      src={img} 
                      alt={`${product.name} ${index + 1}`} 
                      className="w-20 h-20 object-cover rounded border cursor-pointer hover:border-blue-600" 
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <h1 className="text-3xl font-bold">{product.name}</h1>
              
              <div className="flex items-center gap-2">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={16} 
                      className={i < Math.floor(product.averageRating || product.rating || 0) ? 'fill-current' : 'text-gray-300'} 
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600">({product.reviewCount || product.reviews || 0} reviews)</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-3xl font-bold text-blue-600">${product.price}</div>
                {product.originalPrice && (
                  <div className="text-lg text-gray-500 line-through">${product.originalPrice}</div>
                )}
              </div>

              <p className="text-gray-700">{product.description}</p>

              {/* Color Selection */}
              {product.colors && product.colors.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-2">Color</h3>
                  <div className="flex gap-2">
                    {product.colors.map(color => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`w-8 h-8 rounded-full border-2 ${
                          selectedColor === color ? 'border-blue-600' : 'border-gray-300'
                        }`}
                        style={{ backgroundColor: color.toLowerCase() }}
                        title={color}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selection */}
              {product.sizes && product.sizes.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-2">Size</h3>
                  <div className="flex gap-2">
                    {product.sizes.map(size => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-3 py-1 border rounded ${
                          selectedSize === size ? 'border-blue-600 text-blue-600 bg-blue-50' : 'border-gray-300'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div>
                <h3 className="font-semibold mb-2">Quantity</h3>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))} 
                    className="px-3 py-1 border rounded hover:bg-gray-100"
                  >
                    -
                  </button>
                  <span className="px-4 py-1 border rounded bg-gray-50">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)} 
                    className="px-3 py-1 border rounded hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-blue-600 text-white py-3 px-6 rounded font-semibold hover:bg-blue-700 transition-colors"
                >
                  Add to Cart
                </button>
                <button
                  onClick={handleAddToFavorites}
                  className={`p-3 border rounded hover:bg-gray-100 ${
                    isFavorite(product.id.toString()) ? 'text-red-500 border-red-500' : ''
                  }`}
                >
                  <Heart size={20} className={isFavorite(product.id.toString()) ? 'fill-current' : ''} />
                </button>
                <button className="p-3 border rounded hover:bg-gray-100">
                  <Share2 size={20} />
                </button>
              </div>

              {/* Product Details */}
              <div className="border-t pt-4 space-y-2 text-sm">
                <div><strong>Category:</strong> {product.category}</div>
                <div><strong>In Stock:</strong> {product.inStock ? 'Yes' : 'No'}</div>
                {product.weight && <div><strong>Weight:</strong> {product.weight}</div>}
                {product.material && <div><strong>Material:</strong> {product.material}</div>}
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-12">
            <div className="flex border-b">
              <button
                onClick={() => setActiveTab('description')}
                className={`px-6 py-3 font-semibold ${
                  activeTab === 'description' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'
                }`}
              >
                Description
              </button>
              <button
                onClick={() => setActiveTab('additional')}
                className={`px-6 py-3 font-semibold ${
                  activeTab === 'additional' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'
                }`}
              >
                Additional Information
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`px-6 py-3 font-semibold ${
                  activeTab === 'reviews' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'
                }`}
              >
                Reviews ({product.reviewCount || product.reviews || 0})
              </button>
            </div>

            <div className="py-6">
              {activeTab === 'description' && (
                <div>
                  <h3 className="font-bold mb-4">Description</h3>
                  <p className="text-gray-700">{product.description}</p>
                </div>
              )}

              {activeTab === 'additional' && (
                <div>
                  <h3 className="font-bold mb-4">Additional Information</h3>
                  <table className="w-full border border-gray-200">
                    <tbody>
                      {product.weight && (
                        <tr>
                          <td className="border border-gray-200 px-4 py-2 font-semibold bg-gray-50">Weight</td>
                          <td className="border border-gray-200 px-4 py-2">{product.weight}</td>
                        </tr>
                      )}
                      {product.material && (
                        <tr>
                          <td className="border border-gray-200 px-4 py-2 font-semibold bg-gray-50">Material</td>
                          <td className="border border-gray-200 px-4 py-2">{product.material}</td>
                        </tr>
                      )}
                      <tr>
                        <td className="border border-gray-200 px-4 py-2 font-semibold bg-gray-50">Category</td>
                        <td className="border border-gray-200 px-4 py-2">{product.category}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div>
                  <h3 className="font-bold mb-4">Customer Reviews</h3>
                  <div className="text-center py-8 text-gray-500">
                    No reviews yet. Be the first to review this product!
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ProductPage;