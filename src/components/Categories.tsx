import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { categoriesApi, Category } from '../services/api';

const Categories = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const categoryImages: Record<string, string> = {
    'Men': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
    'Women': 'https://images.unsplash.com/photo-1494790108755-2616c9c0e8e0?w=200&h=200&fit=crop',
    'Shoes': 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=200&h=200&fit=crop',
    'Bags': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200&h=200&fit=crop',
    'Electronics': 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=200&h=200&fit=crop',
  };

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const data = await categoriesApi.getAll();
        console.log('Fetched categories:', data);
        setCategories(Array.isArray(data) ? data : []);
        setError(null);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
        setError('Failed to load categories');
        setCategories([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  if (loading) {
    return (
      <section className="py-4 md:py-8 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex gap-3 md:gap-6 overflow-x-auto pb-4 scrollbar-hide">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="flex flex-col items-center min-w-[80px] md:min-w-[100px]">
                <div className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-gray-300 animate-pulse mb-2 md:mb-3"></div>
                <div className="w-12 md:w-16 h-3 md:h-4 bg-gray-300 animate-pulse rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-4 md:py-8 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center text-gray-500 text-sm md:text-base">
            {error}
          </div>
        </div>
      </section>
    );
  }

  if (categories.length === 0) {
    return (
      <section className="py-4 md:py-8 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center text-gray-500 text-sm md:text-base">
            No categories available
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-4 md:py-8 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex gap-3 md:gap-6 overflow-x-auto pb-4 scrollbar-hide">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/category/${category.id}`}
              className="flex flex-col items-center min-w-[80px] md:min-w-[100px] group flex-shrink-0"
            >
              <div className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-gray-100 mb-2 md:mb-3 group-hover:shadow-lg transition-shadow overflow-hidden">
                <img
                  src={categoryImages[category.name] || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200&h=200&fit=crop'}
                  alt={category.name}
                  className="w-full h-full object-cover rounded-full"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://via.placeholder.com/200x200?text=' + encodeURIComponent(category.name);
                  }}
                />
              </div>
              <span className="text-xs md:text-sm text-gray-700 text-center group-hover:text-blue-600 transition-colors font-medium">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;