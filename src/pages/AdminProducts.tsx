import React, { useEffect, useState } from 'react';
import SidebarAdmin from '../components/admin/SidebarAdmin';
import { Plus, Edit, Trash2, Search, Filter, AlertCircle } from 'lucide-react';
import { productsApi, categoriesApi } from '../services/api';
import ProductFormModal from '../components/admin/ProductFormModal';

const AdminProducts: React.FC = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [productsRes, categoriesRes] = await Promise.all([
        productsApi.getAll(),
        categoriesApi.getAll(),
      ]);
      setProducts(productsRes);
      setCategories(categoriesRes);
    } catch (err: any) {
      setError(err.message || 'Failed to load data');
      console.error('Failed to load data', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddProduct = () => {
    setSelectedProduct(null);
    setIsModalOpen(true);
  };

  const handleEditProduct = (product: any) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleDeleteProduct = async (id: string) => {
    try {
      const response = await fetch(`http://localhost:8080/api/products/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Failed to delete product' }));
        throw new Error(errorData.message || `Error ${response.status}`);
      }
      setProducts(products.filter(p => p.id !== id));
      setDeleteConfirm(null);
      setSuccessMsg('Product deleted successfully!');
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err: any) {
      setError(err.message || 'Failed to delete product');
      console.error('Delete error:', err);
    }
  };

  // Filter products based on search term
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmitProduct = async (data: any) => {
    try {
      setIsSubmitting(true);
      setError('');
      const token = localStorage.getItem('token');
      
      if (selectedProduct) {
        // Update - PUT
        const response = await fetch(`http://localhost:8080/api/products/${selectedProduct.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(data)
        });
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({ message: 'Failed to update product' }));
          throw new Error(errorData.message || `Error ${response.status}`);
        }
        const updated = await response.json();
        setProducts(products.map(p => p.id === selectedProduct.id ? (updated.product || updated.data) : p));
        setSuccessMsg('Product updated successfully!');
      } else {
        // Create - POST
        const response = await fetch('http://localhost:8080/api/products', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(data)
        });
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({ message: 'Failed to create product' }));
          throw new Error(errorData.message || `Error ${response.status}`);
        }
        const created = await response.json();
        setProducts([...products, (created.product || created.data)]);
        setSuccessMsg('Product created successfully!');
      }
      
      setTimeout(() => setSuccessMsg(''), 3000);
      setIsModalOpen(false);
      setSelectedProduct(null);
    } catch (err: any) {
      setError(err.message || 'Failed to save product');
      console.error('Submit error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex flex-col lg:flex-row">
        <SidebarAdmin />
        <main className="flex-1 p-3 md:p-6 lg:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-3">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold">Products</h1>
              <p className="text-xs sm:text-sm text-gray-500">Dashboard / Product List</p>
            </div>
            <button
              onClick={handleAddProduct}
              className="bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 flex items-center gap-2 w-full sm:w-auto justify-center text-sm sm:text-base"
            >
              <Plus size={18} /> Add Product
            </button>
          </div>

          {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">{error}</div>}
          {successMsg && (
            <div className="bg-green-100 text-green-700 p-3 rounded mb-4 text-sm">{successMsg}</div>
          )}

          <div className="bg-white shadow rounded-lg p-3 sm:p-4 md:p-6 mb-6">
            <div className="flex flex-col gap-3">
              <div className="w-full relative">
                <Search size={16} className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 w-full sm:w-auto justify-center text-sm">
                <Filter size={16} /> Filter
              </button>
            </div>
          </div>

          <div className="bg-white shadow rounded-lg overflow-hidden">
            {loading ? (
              <div className="p-8 text-center text-gray-500 text-sm sm:text-base">Loading products...</div>
            ) : filteredProducts.length === 0 ? (
              <div className="p-8 text-center text-gray-500 text-sm sm:text-base">No products found</div>
            ) : (
              <>
                {/* Desktop Table View */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 border-b">
                      <tr>
                        <th className="px-4 lg:px-6 py-3 text-left font-semibold text-gray-700">Product</th>
                        <th className="px-4 lg:px-6 py-3 text-left font-semibold text-gray-700 hidden lg:table-cell">Category</th>
                        <th className="px-4 lg:px-6 py-3 text-left font-semibold text-gray-700">Price</th>
                        <th className="px-4 lg:px-6 py-3 text-left font-semibold text-gray-700 hidden xl:table-cell">Stock</th>
                        <th className="px-4 lg:px-6 py-3 text-left font-semibold text-gray-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((prod) => (
                        <tr key={prod.id} className="border-b hover:bg-gray-50 transition-colors">
                          <td className="px-4 lg:px-6 py-3 font-medium truncate max-w-xs text-gray-900">{prod.name}</td>
                          <td className="px-4 lg:px-6 py-3 text-gray-600 hidden lg:table-cell">{prod.category || 'N/A'}</td>
                          <td className="px-4 lg:px-6 py-3 font-semibold text-gray-900">${prod.price?.toFixed(2) || '0.00'}</td>
                          <td className="px-4 lg:px-6 py-3 hidden xl:table-cell">
                            <span className={prod.quantity > 10 ? 'text-green-600 font-semibold' : prod.quantity > 0 ? 'text-yellow-600 font-semibold' : 'text-red-600 font-semibold'}>
                              {prod.quantity || 0}
                            </span>
                          </td>
                          <td className="px-4 lg:px-6 py-3">
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleEditProduct(prod)}
                                className="p-2 hover:bg-blue-100 text-blue-600 rounded transition-colors"
                                title="Edit"
                              >
                                <Edit size={16} />
                              </button>
                              <button
                                onClick={() => setDeleteConfirm(prod.id)}
                                className="p-2 hover:bg-red-100 text-red-600 rounded transition-colors"
                                title="Delete"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Card View */}
                <div className="md:hidden">
                  <div className="divide-y">
                    {filteredProducts.map((prod) => (
                      <div key={prod.id} className="p-4 border-b last:border-b-0 hover:bg-gray-50 transition-colors">
                        <div className="flex justify-between items-start mb-3">
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 text-sm mb-1">{prod.name}</h3>
                            <p className="text-xs text-gray-600">{prod.category || 'N/A'}</p>
                          </div>
                          <div className="flex gap-1 ml-2">
                            <button
                              onClick={() => handleEditProduct(prod)}
                              className="p-1.5 hover:bg-blue-100 text-blue-600 rounded transition-colors flex-shrink-0"
                              title="Edit"
                            >
                              <Edit size={14} />
                            </button>
                            <button
                              onClick={() => setDeleteConfirm(prod.id)}
                              className="p-1.5 hover:bg-red-100 text-red-600 rounded transition-colors flex-shrink-0"
                              title="Delete"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-2 text-xs">
                          <div>
                            <p className="text-gray-500">Price</p>
                            <p className="font-semibold text-gray-900">${prod.price?.toFixed(2) || '0.00'}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Stock</p>
                            <p className={prod.quantity > 10 ? 'font-semibold text-green-600' : prod.quantity > 0 ? 'font-semibold text-yellow-600' : 'font-semibold text-red-600'}>
                              {prod.quantity || 0}
                            </p>
                          </div>
                          <div>
                            <p className="text-gray-500">Status</p>
                            <p className={prod.quantity > 0 ? 'font-semibold text-green-600' : 'font-semibold text-red-600'}>
                              {prod.quantity > 0 ? 'In Stock' : 'Out'}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
            {!loading && (
              <div className="px-4 md:px-6 py-4 bg-gray-50 text-xs sm:text-sm text-gray-600 border-t">
                Showing <span className="font-semibold">{filteredProducts.length}</span> of <span className="font-semibold">{products.length}</span> products
              </div>
            )}
          </div>
          {deleteConfirm && (
            <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-center justify-center p-4">
              <div className="bg-white rounded-lg p-6 max-w-sm w-full">
                <div className="flex items-center gap-3 mb-4">
                  <AlertCircle size={24} className="text-red-600 flex-shrink-0" />
                  <h3 className="text-lg font-bold text-gray-900">Confirm Delete</h3>
                </div>
                <p className="text-gray-600 mb-6 text-sm">Are you sure you want to delete this product? This action cannot be undone.</p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setDeleteConfirm(null)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium text-sm transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleDeleteProduct(deleteConfirm)}
                    className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium text-sm transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          )}

          <ProductFormModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onSubmit={handleSubmitProduct}
            product={selectedProduct}
            categories={categories}
            isLoading={isSubmitting}
          />
        </main>
      </div>
    </div>
  );
};

export default AdminProducts;