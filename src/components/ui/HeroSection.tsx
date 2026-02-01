import heroModel from "@/assets/hero-model.jpg";
import sneakers from "@/assets/sneakers.jpg";
import womensFashion from "@/assets/womens-fashion.jpg";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="bg-secondary py-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Hero Banner */}
          <div className="lg:col-span-2 relative bg-gradient-to-r from-hero-from to-hero-to rounded-lg overflow-hidden min-h-[400px] lg:min-h-[500px]">
            <div className="absolute inset-0 flex">
              {/* Text Content */}
              <div className="flex flex-col justify-center p-8 lg:p-12 z-10 w-1/2">
                <span className="text-sm tracking-widest text-foreground mb-2">NEW ARRIVALS</span>
                <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-4 leading-tight">
                  SUMMER SALE
                </h2>
                
                {/* Price Badge */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="relative">
                    <div className="w-16 h-16 bg-price rounded-full flex items-center justify-center">
                      <span className="text-price-foreground font-bold text-lg">
                        <span className="text-xs align-top">$</span>39
                      </span>
                    </div>
                  </div>
                  <span className="text-2xl lg:text-3xl font-bold text-foreground">MIN. 40% OFF</span>
                </div>

                <Button variant="outline" className="w-fit border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all">
                  SHOP NOW
                </Button>
              </div>

              {/* Hero Image */}
              <div className="w-1/2 flex items-end justify-center">
                <img 
                  src={heroModel} 
                  alt="Summer Fashion" 
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Right Side Promo Cards */}
          <div className="flex flex-col gap-6">
            {/* White Sneakers Card */}
            <div className="relative bg-secondary rounded-lg overflow-hidden flex-1 min-h-[200px]">
              <div className="absolute inset-0 flex">
                <div className="w-1/2 p-6 flex flex-col justify-center">
                  <span className="text-primary text-sm font-medium mb-1">WHITE SNEAKERS</span>
                  <h3 className="text-xl lg:text-2xl font-bold text-foreground mb-1">MIN. 30% OFF</h3>
                  <p className="text-muted-foreground text-sm mb-4">Men Fashionable Shoes</p>
                  <Button className="w-fit">
                    SHOP NOW
                  </Button>
                </div>
                <div className="w-1/2 flex items-center justify-center p-4">
                  <img 
                    src={sneakers} 
                    alt="White Sneakers" 
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>

            {/* Women's Fashion Card */}
            <div className="relative bg-secondary rounded-lg overflow-hidden flex-1 min-h-[200px]">
              <div className="absolute inset-0 flex">
                <div className="w-1/2 p-6 flex flex-col justify-center">
                  <span className="text-primary text-sm font-medium mb-1">WOMEN'S FASHION</span>
                  <h3 className="text-xl lg:text-2xl font-bold text-foreground mb-1">UP TO 65% OFF</h3>
                  <p className="text-muted-foreground text-sm mb-4">Shoes & Backpacks</p>
                  <Button className="w-fit">
                    SHOP NOW
                  </Button>
                </div>
                <div className="w-1/2 flex items-center justify-center p-4">
                  <img 
                    src={womensFashion} 
                    alt="Women's Fashion" 
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
