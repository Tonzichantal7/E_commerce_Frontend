import { Search, User, Heart, ShoppingCart, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="bg-background border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20 gap-8">
          {/* Logo */}
          <a href="/" className="flex-shrink-0">
            <h1 className="text-3xl font-bold text-primary">kapee.</h1>
          </a>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl hidden md:flex">
            <div className="flex w-full border border-border rounded-sm overflow-hidden">
              <Input
                type="text"
                placeholder="Search for products, categories, brands, sku..."
                className="flex-1 border-0 rounded-none focus-visible:ring-0 focus-visible:ring-offset-0"
              />
              <div className="flex items-center border-l border-border px-3 bg-background">
                <button className="flex items-center gap-1 text-sm text-muted-foreground whitespace-nowrap">
                  All Categories <ChevronDown className="w-4 h-4" />
                </button>
              </div>
              <Button className="rounded-none px-4">
                <Search className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* User Actions */}
          <div className="flex items-center gap-6">
            <a href="#" className="flex items-center gap-2 hover:text-primary transition-colors">
              <User className="w-6 h-6" />
              <div className="hidden lg:block text-sm">
                <div className="text-muted-foreground text-xs">HELLO,</div>
                <div className="font-semibold">SIGN IN</div>
              </div>
            </a>
            
            <a href="#" className="relative hover:text-primary transition-colors">
              <Heart className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs w-4 h-4 rounded-full flex items-center justify-center">
                0
              </span>
            </a>
            
            <a href="#" className="flex items-center gap-2 hover:text-primary transition-colors">
              <div className="relative">
                <ShoppingCart className="w-6 h-6" />
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs w-4 h-4 rounded-full flex items-center justify-center">
                  3
                </span>
              </div>
              <div className="hidden lg:block text-sm">
                <div className="text-muted-foreground text-xs">Cart</div>
                <div className="font-semibold">$124.00</div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
