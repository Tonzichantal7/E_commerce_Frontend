import { ChevronDown, Newspaper, HelpCircle, Mail } from "lucide-react";

const TopBar = () => {
  return (
    <div className="bg-topbar text-topbar-foreground">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-10 text-sm">
          {/* Left side */}
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-1 hover:opacity-80 transition-opacity">
              ENGLISH <ChevronDown className="w-3 h-3" />
            </button>
            <button className="flex items-center gap-1 hover:opacity-80 transition-opacity">
              $ DOLLAR (US) <ChevronDown className="w-3 h-3" />
            </button>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-6">
            <span className="hidden md:inline">WELCOME TO OUR STORE!</span>
            <a href="#" className="flex items-center gap-1.5 hover:opacity-80 transition-opacity">
              <Newspaper className="w-4 h-4" /> BLOG
            </a>
            <a href="#" className="flex items-center gap-1.5 hover:opacity-80 transition-opacity">
              <HelpCircle className="w-4 h-4" /> FAQ
            </a>
            <a href="#" className="flex items-center gap-1.5 hover:opacity-80 transition-opacity">
              <Mail className="w-4 h-4" /> CONTACT US
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
