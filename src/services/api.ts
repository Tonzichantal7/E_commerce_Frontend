const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  };
};

const handleApiError = async (response: Response) => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ message: 'Network error' }));
    throw new Error(errorData.message || `HTTP ${response.status}: ${response.statusText}`);
  }
  return response;
};

// Check if backend is available
const checkBackendHealth = async (): Promise<boolean> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/products`, { 
      method: 'HEAD',
      signal: AbortSignal.timeout(5000) // 5 second timeout
    });
    return response.ok;
  } catch {
    return false;
  }
};

export interface Product {
  id: string;
  name: string;
  category: string;
  categoryId: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  colors: string[];
  sizes: string[];
  image: string;
  images?: string[];
  isFeatured: boolean;
  description: string;
  weight: string;
  material: string;
  vendorId: string;
  inStock: boolean;
  quantity: number;
  averageRating?: number;
  reviewCount?: number;
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  size?: string;
  color?: string;
}

export interface User {
  id: string;
  email: string;
  username?: string;
  name?: string;
}

export interface AuthResponse {
  success: boolean;
  user?: User;
  token?: string;
  message?: string;
  error?: string;
}

// Products API
export const productsApi = {
  getAll: async (): Promise<Product[]> => {
    console.log('Fetching products from:', `${API_BASE_URL}/api/products`);
    const response = await fetch(`${API_BASE_URL}/api/products`);
    console.log('Products API response status:', response.status);
    await handleApiError(response);
    const data = await response.json();
    console.log('Products API response:', data);
    return data.products || [];
  },

  getById: async (id: string): Promise<Product> => {
    const response = await fetch(`${API_BASE_URL}/api/products/${id}`);
    await handleApiError(response);
    const data = await response.json();
    return data.product;
  },

  getByCategory: async (categoryId: string): Promise<Product[]> => {
    console.log('Fetching products for category:', categoryId);
    const response = await fetch(`${API_BASE_URL}/api/products/category/${categoryId}`);
    console.log('Category products API response status:', response.status);
    await handleApiError(response);
    const data = await response.json();
    console.log('Category products API response:', data);
    return data.products || [];
  },

  getFeatured: async (): Promise<Product[]> => {
    console.log('Fetching featured products from:', `${API_BASE_URL}/api/products?isFeatured=true`);
    const response = await fetch(`${API_BASE_URL}/api/products?isFeatured=true`);
    console.log('Featured products API response status:', response.status);
    await handleApiError(response);
    const data = await response.json();
    console.log('Featured products API response:', data);
    // If no featured products found, return empty array
    return data.products || [];
  },

  create: async (productData: any): Promise<any> => {
    const response = await fetch(`${API_BASE_URL}/api/products`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(productData)
    });
    await handleApiError(response);
    return response.json();
  },

  update: async (id: string, productData: any): Promise<any> => {
    const response = await fetch(`${API_BASE_URL}/api/products/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(productData)
    });
    await handleApiError(response);
    return response.json();
  },

  delete: async (id: string): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/api/products/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    await handleApiError(response);
  }
};

// Cart API
export const cartApi = {
  getCart: async (): Promise<CartItem[]> => {
    const response = await fetch(`${API_BASE_URL}/api/cart`, {
      headers: getAuthHeaders()
    });
    await handleApiError(response);
    const data = await response.json();
    return data.cart?.items || [];
  },

  addToCart: async (productId: string, quantity: number = 1, size?: string, color?: string): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/api/cart/items`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ productId, quantity, size, color })
    });
    await handleApiError(response);
  },

  updateQuantity: async (itemId: string, quantity: number): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/api/cart/items/${itemId}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ quantity })
    });
    await handleApiError(response);
  },

  removeFromCart: async (itemId: string): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/api/cart/items/${itemId}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    await handleApiError(response);
  },

  clearCart: async (): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/api/cart`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    await handleApiError(response);
  }
};

export interface Category {
  id: string;
  name: string;
  description?: string;
}

// Categories API
export const categoriesApi = {
  getAll: async (): Promise<Category[]> => {
    console.log('Fetching categories from:', `${API_BASE_URL}/api/categories`);
    const response = await fetch(`${API_BASE_URL}/api/categories`);
    console.log('Categories API response status:', response.status);
    await handleApiError(response);
    const data = await response.json();
    console.log('Categories API response data:', data);
    return data.categories || [];
  }
};

// Auth API
export const authApi = {
  login: async (email: string, password: string): Promise<AuthResponse> => {
    console.log('Attempting login with:', { email });
    const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await response.json();
    console.log('Login response:', { status: response.status, data });
    if (!response.ok) {
      return { success: false, error: data.error || 'Login failed' };
    }
    return { success: true, user: data.user, token: data.token };
  },

  register: async (email: string, password: string, name: string): Promise<AuthResponse> => {
    console.log('Attempting registration with:', { email, name });
    const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, name })
    });
    const data = await response.json();
    console.log('Register response:', { status: response.status, data });
    if (!response.ok) {
      return { success: false, error: data.error || 'Registration failed' };
    }
    return { success: true, user: data.user, token: data.token };
  },

  logout: async (): Promise<void> => {
    const token = localStorage.getItem('token');
    console.log('Attempting logout with token:', !!token);
    if (token) {
      try {
        const response = await fetch(`${API_BASE_URL}/api/auth/logout`, {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${token}` }
        });
        console.log('Logout response:', response.status);
      } catch (error) {
        console.warn('Backend logout failed:', error);
      }
    }
  },

  getProfile: async (): Promise<User> => {
    const response = await fetch(`${API_BASE_URL}/api/auth/profile`, {
      headers: getAuthHeaders()
    });
    await handleApiError(response);
    const data = await response.json();
    return data.user;
  },
};

// Admin / Stats API for dashboard
export const adminApi = {
  // Orders Management
  getAllOrders: async (): Promise<any[]> => {
    const response = await fetch(`${API_BASE_URL}/api/admin/orders`, {
      headers: getAuthHeaders()
    });
    await handleApiError(response);
    const data = await response.json();
    return data.orders || [];
  },

  updateOrderStatus: async (orderId: string, status: string): Promise<any> => {
    const response = await fetch(`${API_BASE_URL}/api/admin/orders/${orderId}/status`, {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify({ status })
    });
    await handleApiError(response);
    return response.json();
  },

  // Users Management
  getAllUsers: async (): Promise<any[]> => {
    const response = await fetch(`${API_BASE_URL}/api/users`, {
      headers: getAuthHeaders()
    });
    await handleApiError(response);
    const data = await response.json();
    return data.users || [];
  },

  getUserById: async (userId: string): Promise<any> => {
    const response = await fetch(`${API_BASE_URL}/api/users/${userId}`, {
      headers: getAuthHeaders()
    });
    await handleApiError(response);
    return response.json();
  },

  updateUser: async (userId: string, updates: any): Promise<any> => {
    const response = await fetch(`${API_BASE_URL}/api/users/${userId}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(updates)
    });
    await handleApiError(response);
    return response.json();
  },

  deleteUser: async (userId: string): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/api/users/${userId}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    await handleApiError(response);
  },

  createUser: async (email: string, password: string, name: string, role: string): Promise<any> => {
    const response = await fetch(`${API_BASE_URL}/api/admin/users`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ email, password, name, role })
    });
    await handleApiError(response);
    return response.json();
  },

  // Products Management
  getAllProductsAdmin: async (): Promise<any[]> => {
    const response = await fetch(`${API_BASE_URL}/api/products?limit=999`, {
      headers: getAuthHeaders()
    });
    await handleApiError(response);
    const data = await response.json();
    return data.products || [];
  },

  getProductById: async (productId: string): Promise<any> => {
    const response = await fetch(`${API_BASE_URL}/api/products/${productId}`, {
      headers: getAuthHeaders()
    });
    await handleApiError(response);
    return response.json();
  },

  createProduct: async (productData: any): Promise<any> => {
    const response = await fetch(`${API_BASE_URL}/api/products`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(productData)
    });
    await handleApiError(response);
    return response.json();
  },

  updateProduct: async (productId: string, productData: any): Promise<any> => {
    const response = await fetch(`${API_BASE_URL}/api/products/${productId}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(productData)
    });
    await handleApiError(response);
    return response.json();
  },

  deleteProduct: async (productId: string): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/api/products/${productId}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    await handleApiError(response);
  },

  // Categories Management
  getAllCategories: async (): Promise<any[]> => {
    const response = await fetch(`${API_BASE_URL}/api/categories`, {
      headers: getAuthHeaders()
    });
    await handleApiError(response);
    const data = await response.json();
    return data.categories || [];
  },

  createCategory: async (categoryData: any): Promise<any> => {
    const response = await fetch(`${API_BASE_URL}/api/categories`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(categoryData)
    });
    await handleApiError(response);
    return response.json();
  },

  updateCategory: async (categoryId: string, categoryData: any): Promise<any> => {
    const response = await fetch(`${API_BASE_URL}/api/categories/${categoryId}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(categoryData)
    });
    await handleApiError(response);
    return response.json();
  },

  deleteCategory: async (categoryId: string): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/api/categories/${categoryId}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    await handleApiError(response);
  },

  // Statistics
  getOrdersSummary: async (): Promise<any> => {
    const response = await fetch(`${API_BASE_URL}/api/stats/orders-summary`, {
      headers: getAuthHeaders()
    });
    await handleApiError(response);
    const data = await response.json();
    return data;
  },

  getRevenueByDay: async (): Promise<{ date: string; revenue: number }[]> => {
    const response = await fetch(`${API_BASE_URL}/api/stats/revenue/daily`, {
      headers: getAuthHeaders()
    });
    await handleApiError(response);
    const data = await response.json();
    return data;
  }
};

// Export health check
export { checkBackendHealth };

// Orders API (admin)
export const ordersApi = {
  getAll: async (): Promise<any[]> => {
    const response = await fetch(`${API_BASE_URL}/api/admin/orders`, {
      headers: getAuthHeaders()
    });
    await handleApiError(response);
    const data = await response.json();
    // backend returns { orders: [...] }
    return data.orders || [];
  }
};

// Users API
export const usersApi = {
  getAll: async (): Promise<any[]> => {
    const response = await fetch(`${API_BASE_URL}/api/users`, {
      headers: getAuthHeaders()
    });
    await handleApiError(response);
    const data = await response.json();
    return data.users || [];
  },

  getById: async (id: string): Promise<any> => {
    const response = await fetch(`${API_BASE_URL}/api/users/${id}`, {
      headers: getAuthHeaders()
    });
    await handleApiError(response);
    const data = await response.json();
    return data.user;
  },

  create: async (userData: any): Promise<any> => {
    const response = await fetch(`${API_BASE_URL}/api/users`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(userData)
    });
    await handleApiError(response);
    return response.json();
  },

  update: async (id: string, userData: any): Promise<any> => {
    const response = await fetch(`${API_BASE_URL}/api/users/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(userData)
    });
    await handleApiError(response);
    return response.json();
  },

  delete: async (id: string): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/api/users/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    await handleApiError(response);
  }
};