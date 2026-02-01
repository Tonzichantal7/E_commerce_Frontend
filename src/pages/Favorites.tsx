import { Link } from 'react-router-dom';
import { useFavorites } from '../store/FavoritesContext';
import ProductCard from '../components/ProductCard';
import { Layout } from '../components/layout';

const Favorites = () => {
  const { favorites } = useFavorites();

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">My Favorites</h1>
        {favorites.length === 0 ? (
          <div className="text-center py-16">
            <h2 className="text-2xl font-semibold mb-4">No favorites yet</h2>
            <p className="text-gray-600 mb-8">Start adding products to your favorites!</p>
            <Link to="/" className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {favorites.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Favorites;