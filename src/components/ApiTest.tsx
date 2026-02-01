import { useState, useEffect } from 'react';
import { categoriesApi, productsApi } from '../services/api';

const ApiTest = () => {
  const [status, setStatus] = useState<{
    categories: 'loading' | 'success' | 'error';
    products: 'loading' | 'success' | 'error';
    featured: 'loading' | 'success' | 'error';
  }>({
    categories: 'loading',
    products: 'loading',
    featured: 'loading'
  });

  const [data, setData] = useState<{
    categories: any[];
    products: any[];
    featured: any[];
  }>({
    categories: [],
    products: [],
    featured: []
  });

  useEffect(() => {
    const testApis = async () => {
      // Test categories
      try {
        const categories = await categoriesApi.getAll();
        setData(prev => ({ ...prev, categories }));
        setStatus(prev => ({ ...prev, categories: 'success' }));
      } catch (error) {
        console.error('Categories API error:', error);
        setStatus(prev => ({ ...prev, categories: 'error' }));
      }

      // Test all products
      try {
        const products = await productsApi.getAll();
        setData(prev => ({ ...prev, products }));
        setStatus(prev => ({ ...prev, products: 'success' }));
      } catch (error) {
        console.error('Products API error:', error);
        setStatus(prev => ({ ...prev, products: 'error' }));
      }

      // Test featured products
      try {
        const featured = await productsApi.getFeatured();
        setData(prev => ({ ...prev, featured }));
        setStatus(prev => ({ ...prev, featured: 'success' }));
      } catch (error) {
        console.error('Featured products API error:', error);
        setStatus(prev => ({ ...prev, featured: 'error' }));
      }
    };

    testApis();
  }, []);

  return (
    <div className="p-4 bg-gray-100 rounded-lg">
      <h3 className="text-lg font-bold mb-4">API Connection Test</h3>
      
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <span>Categories:</span>
          <span className={`px-2 py-1 rounded text-sm ${
            status.categories === 'loading' ? 'bg-yellow-200' :
            status.categories === 'success' ? 'bg-green-200' : 'bg-red-200'
          }`}>
            {status.categories} ({data.categories.length} items)
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          <span>All Products:</span>
          <span className={`px-2 py-1 rounded text-sm ${
            status.products === 'loading' ? 'bg-yellow-200' :
            status.products === 'success' ? 'bg-green-200' : 'bg-red-200'
          }`}>
            {status.products} ({data.products.length} items)
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          <span>Featured Products:</span>
          <span className={`px-2 py-1 rounded text-sm ${
            status.featured === 'loading' ? 'bg-yellow-200' :
            status.featured === 'success' ? 'bg-green-200' : 'bg-red-200'
          }`}>
            {status.featured} ({data.featured.length} items)
          </span>
        </div>
      </div>
    </div>
  );
};

export default ApiTest;