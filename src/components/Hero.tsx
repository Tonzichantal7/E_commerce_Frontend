import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="bg-white py-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Banner */}
          <div className="lg:col-span-2 relative rounded overflow-hidden h-[400px]">
            <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" 
              alt="Summer Sale" 
              className="w-full h-full object-cover"
            />
            <div className="absolute left-10 top-1/2 transform -translate-y-1/2 z-20 text-white max-w-xs">
              <span className="text-sm font-medium bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full inline-block mb-3">NEW ARRIVALS</span>
              <h2 className="text-4xl font-bold mb-2">SUMMER SALE</h2>
              <p className="text-2xl font-bold text-yellow-300 mb-4">$39 MIN. 40% OFF</p>
              <button className="bg-white text-black px-6 py-2 rounded-full font-medium flex items-center hover:bg-gray-100 transition-colors">
                SHOP NOW <ArrowRight size={16} className="ml-2" />
              </button>
            </div>
          </div>
          
          {/* Right Side Banners */}
          <div className="space-y-6">
            {/* Top Right Banner */}
            <div className="relative rounded overflow-hidden h-[187px] group">
              <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-transparent z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1600269452121-4f2416e55c28?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=735&q=80" 
                alt="White Sneakers" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute bottom-4 left-4 z-20">
                <h3 className="text-white font-bold text-lg">WHITE SNEAKERS</h3>
                <p className="text-white/80 text-sm mb-2">Men Fashionable Shoes</p>
                <p className="text-yellow-300 font-bold">MIN. 30% OFF</p>
                <button className="mt-2 text-white text-sm flex items-center hover:underline">
                  SHOP NOW <ArrowRight size={14} className="ml-1" />
                </button>
              </div>
            </div>
            
            {/* Bottom Right Banner */}
            <div className="relative rounded overflow-hidden h-[187px] group">
              <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-transparent z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=735&q=80" 
                alt="Women's Fashion" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute bottom-4 left-4 z-20">
                <h3 className="text-white font-bold text-lg">WOMEN'S FASHION</h3>
                <p className="text-yellow-300 font-bold">UP TO 65% OFF</p>
                <button className="mt-2 text-white text-sm flex items-center hover:underline">
                  SHOP NOW <ArrowRight size={14} className="ml-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;