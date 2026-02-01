import { Menu, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

const navItems = [
  { name: "HOME", hasDropdown: true, link: "/" },
  { name: "MEN", hasDropdown: false, link: "/men" },
  { name: "SHOP", hasDropdown: true, link: "/shop" },
  { name: "PAGES", hasDropdown: true, link: "#" },
  { name: "BLOG", hasDropdown: true, link: "/blog" },
  { name: "ELEMENTS", hasDropdown: true, link: "#" },
  { name: "BUY NOW", hasDropdown: false, link: "#" },
];

const Navigation = () => {
  return (
    <nav className="bg-background border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center h-12 gap-8">
          {/* Shop by Department */}
          <button className="flex items-center gap-3 font-semibold text-sm hover:text-primary transition-colors">
            SHOP BY DEPARTMENT
            <Menu className="w-5 h-5" />
          </button>

          {/* Main Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.link}
                className="flex items-center gap-1 px-4 py-3 text-sm font-medium hover:text-primary transition-colors"
              >
                {item.name}
                {item.hasDropdown && <ChevronDown className="w-4 h-4" />}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
