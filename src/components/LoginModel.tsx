import React, { useState } from 'react';
import { X, Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { login, register, loading } = useAuth();
  const [isLoginView, setIsLoginView] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    remember: false
  });

  if (!isOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    setError(''); // Clear error when user types
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      let result;
      if (isLoginView) {
        result = await login(formData.email, formData.password);
      } else {
        result = await register(formData.email, formData.password, formData.name);
      }

      if (result.success) {
        onClose();
        // Don't navigate, just close modal and let the app update
      } else {
        setError(result.error || 'An error occurred');
      }
    } catch (err) {
      setError('An unexpected error occurred');
    }
  };

  const switchView = () => {
    setIsLoginView(!isLoginView);
    setShowPassword(false);
    setError('');
    setFormData({ email: '', password: '', name: '', remember: false });
  };

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white w-full max-w-[850px] flex flex-col md:flex-row shadow-2xl rounded-sm overflow-hidden animate-in fade-in zoom-in duration-200">
        <button onClick={onClose} className="absolute right-4 top-4 text-gray-400 hover:text-black z-10">
          <X size={24} />
        </button>

        {/* Left Side */}
        <div className="bg-[#2b78ef] text-white p-12 md:w-[40%] flex flex-col justify-center">
          <h2 className="text-4xl font-bold mb-6">
            {isLoginView ? 'Login' : 'Sign Up'}
          </h2>
          <p className="text-lg opacity-90 leading-relaxed font-medium">
            {isLoginView 
              ? 'Get access to your Orders, Wishlist and Recommendations.' 
              : 'Looks like you\'re new here! Sign up with your details to get started.'}
          </p>
        </div>

        {/* Right Side */}
        <div className="p-12 md:w-[60%] bg-white">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded text-sm">
                {error}
              </div>
            )}

            <div className="border-b border-gray-200">
              <input 
                required
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter Email address" 
                className="w-full py-3 outline-none focus:border-blue-600 text-sm text-black" 
              />
            </div>

            {!isLoginView && (
              <div className="border-b border-gray-200">
                <input 
                  required
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter Full Name" 
                  className="w-full py-3 outline-none focus:border-blue-600 text-sm text-black" 
                />
              </div>
            )}

            <div className="relative border-b border-gray-200">
              <input 
                required
                type={showPassword ? "text" : "password"} 
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Enter Password" 
                className="w-full py-3 outline-none focus:border-blue-600 text-sm text-black" 
              />
              
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-0 top-3 bg-[#2b78ef] text-white p-1.5 rounded-sm hover:bg-blue-700 transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <div className="flex items-center justify-between text-xs pt-2">
              <label className="flex items-center gap-2 cursor-pointer font-medium text-gray-600">
                <input 
                  type="checkbox" 
                  name="remember"
                  checked={formData.remember}
                  onChange={handleInputChange}
                  className="accent-blue-600 w-4 h-4" 
                /> Remember me
              </label>
              {isLoginView && <a href="#" className="text-[#2b78ef] font-bold hover:underline">Lost your password?</a>}
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-[#2b78ef] text-white font-bold py-4 rounded-sm shadow-lg hover:bg-blue-700 transition-all uppercase tracking-widest text-xs disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Please wait...' : (isLoginView ? 'Log In' : 'Continue')}
            </button>

            <div className="text-center pt-4">
              <button 
                type="button"
                onClick={switchView}
                className="text-[#2b78ef] text-sm font-bold hover:underline"
              >
                {isLoginView ? 'New to Kapee? Create an account' : 'Already have an account? Login'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;