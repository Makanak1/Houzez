import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu, Home, Building2, User as UserIcon, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const MobileMenu = () => {
  const [open, setOpen] = useState(false);

  const menuItems = [
    { icon: Home, label: "Home", path: "/" },
    { icon: Building2, label: "Properties", path: "/properties" },
    { icon: UserIcon, label: "Realtors", path: "/realtors" },
    { icon: Phone, label: "Contact", path: "/contact" },
  ];

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-6 w-6" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[300px] bg-card">
        <div className="flex flex-col gap-6 mt-8">
          <div className="flex items-center gap-2 px-2">
            <Home className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold">houzez</span>
          </div>
          
          <nav className="flex flex-col gap-2">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-accent transition-colors"
              >
                <item.icon className="h-5 w-5 text-muted-foreground" />
                <span className="font-medium">{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="px-4 pt-4 border-t space-y-2">
            <Button variant="accent" className="w-full" asChild>
              <Link to="/create-listing" onClick={() => setOpen(false)}>
                CREATE A LISTING
              </Link>
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileMenu;
