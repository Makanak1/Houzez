import { Button } from "@/components/ui/button";
import { Home, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import MobileMenu from "./MobileMenu";

const Header = () => {

  return (
    <header className="bg-primary text-primary-foreground sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Mobile Menu */}
          <MobileMenu />

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
            <Home className="h-8 w-8" />
            <span className="text-2xl font-bold">houzez</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="hover:text-accent transition-colors font-medium">
              HOME
            </Link>
            <Link to="/properties" className="hover:text-accent transition-colors font-medium">
              PROPERTIES
            </Link>
            <Link to="/realtors" className="hover:text-accent transition-colors font-medium">
              REALTORS
            </Link>
            <Link to="/contact" className="hover:text-accent transition-colors font-medium">
              CONTACT
            </Link>
          </nav>

          {/* Contact & CTA */}
          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-2 text-primary-foreground">
              <Phone className="h-4 w-4" />
              <span className="font-medium">(800) 987 6543</span>
            </div>
            <Button variant="accent" size="lg" className="hidden sm:flex" asChild>
              <Link to="/create-listing">CREATE A LISTING</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
