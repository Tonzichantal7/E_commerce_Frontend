import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/layout';
import { useAuth } from '../contexts/AuthContext';

export const AuthPage: React.FC = () => {
  const { user, isAuthenticated, login, register, logout, loading } = useAuth();
  const [loginData, setLoginData] = useState({ email: '', password: '', remember: false });
  const [registerData, setRegisterData] = useState({ email: '', password: '', username: '' });
  const [loginError, setLoginError] = useState('');
  const [registerError, setRegisterError] = useState('');

  const handleLoginChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setLoginData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleRegisterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setRegisterData(prev => ({ ...prev, [name]: value }));
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const result = await login(loginData.email, loginData.password);
    if (!result.success) {
      setLoginError(result.error || 'Login failed');
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegisterError('');
    const result = await register(registerData.email, registerData.password, registerData.username);
    if (!result.success) {
      setRegisterError(result.error || 'Registration failed');
    }
  };

  return (
    <Layout>
      <div className="bg-[#fcfcfc] min-h-screen">
      <div className="relative h-[200px] flex items-center justify-center bg-[#222] mb-16">
        <h1 className="text-4xl font-black text-white uppercase tracking-tighter">My Account</h1>
      </div>

      <div className="container mx-auto px-4 max-w-5xl mb-20">
        {isAuthenticated && user ? (
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-black uppercase mb-6 border-b-2 border-blue-600 w-max pb-2">Account Information</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">Personal Details</h3>
                  <div className="space-y-2 text-sm">
                    <p><strong>Username:</strong> {user.username}</p>
                    <p><strong>Email:</strong> {user.email}</p>
                    <p><strong>Account ID:</strong> {user.id}</p>
                    <p><strong>Member Since:</strong> {new Date().toLocaleDateString()}</p>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">Account Actions</h3>
                  <div className="space-y-2">
                    <Link to="/favorites" className="block text-blue-600 hover:underline">View Favorites</Link>
                    <Link to="/cart" className="block text-blue-600 hover:underline">View Cart</Link>
                    <Link to="/product" className="block text-blue-600 hover:underline">Continue Shopping</Link>
                    <button
                      onClick={logout}
                      className="block text-red-600 hover:underline"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">

          <div>
            <h2 className="text-2xl font-black uppercase mb-8 border-b-2 border-blue-600 w-max pb-2">Login</h2>
            <form onSubmit={handleLoginSubmit} className="space-y-6">
              {loginError && <div className="text-red-500 text-sm">{loginError}</div>}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase text-gray-600 tracking-wider">Email address *</label>
                <input
                  type="email"
                  name="email"
                  value={loginData.email}
                  onChange={handleLoginChange}
                  className="border border-gray-200 p-3 text-sm focus:border-blue-600 outline-none transition-all"
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase text-gray-600 tracking-wider">Password *</label>
                <input
                  type="password"
                  name="password"
                  value={loginData.password}
                  onChange={handleLoginChange}
                  className="border border-gray-200 p-3 text-sm focus:border-blue-600 outline-none transition-all"
                  required
                />
              </div>
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-xs text-gray-500 cursor-pointer">
                  <input
                    type="checkbox"
                    name="remember"
                    checked={loginData.remember}
                    onChange={handleLoginChange}
                    className="accent-blue-600"
                  /> Remember me
                </label>
                <a href="#" className="text-xs text-blue-600 hover:underline">Lost password?</a>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white font-black py-4 uppercase text-xs tracking-[0.2em] hover:bg-black transition-all disabled:opacity-50"
              >
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </form>
          </div>

          <div>
            <h2 className="text-2xl font-black uppercase mb-8 border-b-2 border-blue-600 w-max pb-2">Register</h2>
            <form onSubmit={handleRegisterSubmit} className="space-y-6">
              {registerError && <div className="text-red-500 text-sm">{registerError}</div>}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase text-gray-600 tracking-wider">Username *</label>
                <input
                  type="text"
                  name="username"
                  value={registerData.username}
                  onChange={handleRegisterChange}
                  className="border border-gray-200 p-3 text-sm focus:border-blue-600 outline-none transition-all"
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase text-gray-600 tracking-wider">Email address *</label>
                <input
                  type="email"
                  name="email"
                  value={registerData.email}
                  onChange={handleRegisterChange}
                  className="border border-gray-200 p-3 text-sm focus:border-blue-600 outline-none transition-all"
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase text-gray-600 tracking-wider">Password *</label>
                <input
                  type="password"
                  name="password"
                  value={registerData.password}
                  onChange={handleRegisterChange}
                  className="border border-gray-200 p-3 text-sm focus:border-blue-600 outline-none transition-all"
                  required
                />
              </div>
              <p className="text-xs text-gray-400 leading-relaxed italic">
                Your personal data will be used to support your experience throughout this website.
              </p>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-white border-2 border-blue-600 text-blue-600 font-black py-4 uppercase text-xs tracking-[0.2em] hover:bg-blue-600 hover:text-white transition-all disabled:opacity-50"
              >
                {loading ? 'Registering...' : 'Register'}
              </button>
            </form>
          </div>

        </div>

        )}

        <div className="text-center mt-12">
          <Link to="/contact" className="text-blue-600 hover:underline text-sm font-bold">
            Need help? Contact Us
          </Link>
        </div>
      </div>
    </div>
    </Layout>
  );
};

export default AuthPage;
