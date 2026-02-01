import { Button } from "@/components/ui/button";

// Placeholder images - replace with your actual images
const heroModel = "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop";
const sneakers = "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400&h=300&fit=crop";
const womensFashion = "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=300&fit=crop";

const HeroSection = () => {
  return (
    <section className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Hero Banner */}
        <div className="lg:col-span-2 relative overflow-hidden rounded-lg bg-hero h-[400px] lg:h-[500px]">
          <img
            src={heroModel}
            alt="Summer Fashion Sale - Stylish woman in summer attire"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
          <div className="relative z-10 flex flex-col justify-center h-full p-8 lg:p-12 max-w-md">
            <span className="text-hero-foreground/90 text-sm font-medium tracking-wider mb-2">
              SUMMER SALE
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-hero-foreground mb-4 leading-tight">
              Fashion
              <br />
              Collection
            </h2>
            <p className="text-hero-foreground/80 mb-2">
              Get up to <span className="text-primary font-bold text-xl">50% OFF</span>
            </p>
            <p className="text-hero-foreground/70 text-sm mb-6">
              On selected items only. Limited time offer.
            </p>
            <Button size="lg" className="w-fit">
              SHOP NOW
            </Button>
          </div>
        </div>

        {/* Right Side Cards */}
        <div className="flex flex-col gap-6">
          {/* Sneakers Card */}
          <div className="relative overflow-hidden rounded-lg bg-card h-[235px] group">
            <img
              src={sneakers}
              alt="White Sneakers Collection"
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative z-10 flex flex-col justify-end h-full p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-white text-xs font-medium tracking-wider mb-1">
                NEW ARRIVAL
              </span>
              <h3 className="text-xl font-bold text-white mb-1">
                WHITE SNEAKERS
              </h3>
              <p className="text-white/70 text-sm mb-3">
                Starting at $89
              </p>
              <Button variant="secondary" size="sm" className="w-fit">
                SHOP NOW
              </Button>
            </div>
          </div>

          {/* Women's Fashion Card */}
          <div className="relative overflow-hidden rounded-lg bg-card h-[235px] group">
            <img
              src={womensFashion}
              alt="Women's Fashion Collection"
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative z-10 flex flex-col justify-end h-full p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-white text-xs font-medium tracking-wider mb-1">
                ACCESSORIES
              </span>
              <h3 className="text-xl font-bold text-white mb-1">
                WOMEN'S FASHION
              </h3>
              <p className="text-white/70 text-sm mb-3">
                Up to 30% off
              </p>
              <Button variant="secondary" size="sm" className="w-fit">
                SHOP NOW
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
