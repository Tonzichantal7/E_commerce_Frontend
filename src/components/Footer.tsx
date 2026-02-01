import { Facebook, Twitter, Linkedin, Instagram, Youtube, Rss, Home, Phone, Mail, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#1a2b3c] text-white">
      {/* Category Banner */}
      <div className="bg-gray-100 py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between overflow-x-auto gap-4">
            <div className="flex items-center gap-3 min-w-max">
              <div className="w-12 h-12 bg-gray-300 rounded flex items-center justify-center text-2xl font-bold">B</div>
              <div>
                <div className="font-bold text-gray-800">BEAUTY</div>
                <div className="text-xs text-gray-600">BEAUTY TAGLINE</div>
              </div>
            </div>
            <div className="flex items-center gap-3 min-w-max">
              <div className="w-12 h-12 bg-gray-300 rounded flex items-center justify-center text-2xl font-bold">D</div>
              <div>
                <div className="font-bold text-gray-800">DESIGN</div>
                <div className="text-xs text-gray-600">DESIGN TAGLINE</div>
              </div>
            </div>
            <div className="flex items-center gap-3 min-w-max">
              <div className="w-12 h-12 bg-gray-300 rounded flex items-center justify-center text-2xl font-bold">D</div>
              <div>
                <div className="font-bold text-gray-800">DRESS</div>
                <div className="text-xs text-gray-600">DRESS TAGLINE</div>
              </div>
            </div>
            <div className="flex items-center gap-3 min-w-max">
              <div className="w-12 h-12 bg-gray-300 rounded flex items-center justify-center text-2xl font-bold">F</div>
              <div>
                <div className="font-bold text-gray-800">FASHION</div>
                <div className="text-xs text-gray-600">FASHION TAGLINE</div>
              </div>
            </div>
            <div className="flex items-center gap-3 min-w-max">
              <div className="w-12 h-12 bg-gray-300 rounded flex items-center justify-center text-2xl font-bold">J</div>
              <div>
                <div className="font-bold text-gray-800">JACKET</div>
                <div className="text-xs text-gray-600">JACKET TAGLINE</div>
              </div>
            </div>
            <div className="flex items-center gap-3 min-w-max">
              <div className="w-12 h-12 bg-gray-300 rounded flex items-center justify-center text-2xl font-bold">S</div>
              <div>
                <div className="font-bold text-gray-800">SHOES</div>
                <div className="text-xs text-gray-600">SHOES TAGLINE</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-1">
              <div className="text-3xl font-bold mb-4">kapee.</div>
              <p className="text-gray-400 text-sm mb-6">
                Lorem ipsum dolor sit amet, consectetuer adipiscing elit.
              </p>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <Home size={16} className="mt-1 flex-shrink-0" />
                  <span className="text-gray-400">Lorem Ipsum, 2046 Lorem Ipsum</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={16} className="flex-shrink-0" />
                  <span className="text-gray-400">576-245-2478</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={16} className="flex-shrink-0" />
                  <span className="text-gray-400">info@kapee.com</span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock size={16} className="mt-1 flex-shrink-0" />
                  <span className="text-gray-400">Mon - Fri / 9:00 AM - 6:00 PM</span>
                </div>
              </div>
              <div className="mt-6">
                <div className="bg-green-500 text-white rounded-full w-20 h-20 flex items-center justify-center relative">
                  <div className="text-center">
                    <div className="text-xs">$</div>
                    <div className="text-2xl font-bold">39</div>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-400 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Information */}
            <div>
              <h3 className="text-lg font-bold mb-4">INFORMATION</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Store Location</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Shipping & Delivery</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Latest News</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Our Sitemap</a></li>
              </ul>
            </div>

            {/* Our Service */}
            <div>
              <h3 className="text-lg font-bold mb-4">OUR SERVICE</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Sale</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Customer Service</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Delivery Information</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Payments</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Saved Cards</a></li>
              </ul>
            </div>

            {/* My Account */}
            <div>
              <h3 className="text-lg font-bold mb-4">MY ACCOUNT</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/my-account" className="text-gray-400 hover:text-white transition-colors">My Account</Link></li>
                <li><Link to="/category/men" className="text-gray-400 hover:text-white transition-colors">My Shop</Link></li>
                <li><Link to="/cart" className="text-gray-400 hover:text-white transition-colors">My Cart</Link></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Checkout</a></li>
                <li><Link to="/favorites" className="text-gray-400 hover:text-white transition-colors">My Wishlist</Link></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Tracking Order</a></li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="text-lg font-bold mb-4">NEWSLETTER</h3>
              <p className="text-gray-400 text-sm mb-4">
                Subscribe to our mailing list to get the new updates!
              </p>
              <div className="flex mb-6">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="flex-1 px-4 py-2 bg-white text-gray-800 rounded-l focus:outline-none"
                />
                <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-r transition-colors">
                  SIGN UP
                </button>
              </div>
              <div className="flex gap-2">
                <a href="#" className="w-9 h-9 bg-blue-600 hover:bg-blue-700 rounded flex items-center justify-center transition-colors">
                  <Facebook size={18} />
                </a>
                <a href="#" className="w-9 h-9 bg-gray-700 hover:bg-gray-600 rounded flex items-center justify-center transition-colors">
                  <Twitter size={18} />
                </a>
                <a href="#" className="w-9 h-9 bg-blue-700 hover:bg-blue-800 rounded flex items-center justify-center transition-colors">
                  <Linkedin size={18} />
                </a>
                <a href="#" className="w-9 h-9 bg-pink-600 hover:bg-pink-700 rounded flex items-center justify-center transition-colors">
                  <Instagram size={18} />
                </a>
                <a href="#" className="w-9 h-9 bg-pink-500 hover:bg-pink-600 rounded flex items-center justify-center transition-colors">
                  <Youtube size={18} />
                </a>
                <a href="#" className="w-9 h-9 bg-orange-500 hover:bg-orange-600 rounded flex items-center justify-center transition-colors">
                  <Rss size={18} />
                </a>
                <a href="#" className="w-9 h-9 bg-red-600 hover:bg-red-700 rounded flex items-center justify-center transition-colors">
                  <Youtube size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-400">
              Kapee © 2026 by PressLayouts All Rights Reserved.
            </div>
            <div className="flex gap-2">
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-8 bg-white px-2 rounded" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/b7/PayPal_Logo_Icon_2014.svg" alt="PayPal" className="h-8 bg-white px-2 rounded" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/American_Express_logo_%282018%29.svg" alt="Discover" className="h-8 bg-white px-2 rounded" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Maestro" className="h-8 bg-white px-2 rounded" />
              <div className="h-8 w-12 bg-orange-500 rounded flex items-center justify-center text-white text-xs font-bold">MC</div>
              <div className="h-8 w-12 bg-blue-300 rounded flex items-center justify-center text-white text-xs font-bold">AX</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
