import { Button } from "@/components/ui/button";
import { LogOut, User, Menu } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";

const AdminHeader = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    toast.success("Signed out successfully");
    navigate("/auth");
  };

  const isActive = (path: string) => location.pathname === path;

  const handleNavigate = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  return (
    <header className="border-b bg-card/80 backdrop-blur-lg sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center shadow-lg">
              <User className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                DineSmart Admin
              </h1>
              <p className="text-xs text-muted-foreground hidden sm:block">Control Center</p>
            </div>
          </div>

          {/* Desktop Navigation Menu */}
          <nav className="hidden md:flex items-center gap-2">
            <Button
              variant={isActive("/admin") ? "default" : "ghost"}
              onClick={() => navigate("/admin")}
              className="gap-2"
            >
              Dashboard
            </Button>
            <Button
              variant={isActive("/admin/orders") ? "default" : "ghost"}
              onClick={() => navigate("/admin/orders")}
              className="gap-2"
            >
              Orders
            </Button>
            <Button
              variant={isActive("/admin/menu") ? "default" : "ghost"}
              onClick={() => navigate("/admin/menu")}
              className="gap-2"
            >
              Menu
            </Button>
            <Button
              variant={isActive("/admin/staff") ? "default" : "ghost"}
              onClick={() => navigate("/admin/staff")}
              className="gap-2"
            >
              Staff
            </Button>
            <Button
              variant={isActive("/admin/team") ? "default" : "ghost"}
              onClick={() => navigate("/admin/team")}
              className="gap-2"
            >
              Team
            </Button>
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center gap-2">
            <Button variant="outline" onClick={handleSignOut} className="gap-2">
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Sign Out</span>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <div className="flex flex-col gap-4 mt-8">
                <h2 className="text-lg font-bold mb-4">Menu</h2>
                
                <Button
                  variant={isActive("/admin") ? "default" : "ghost"}
                  onClick={() => handleNavigate("/admin")}
                  className="w-full justify-start"
                >
                  Dashboard
                </Button>
                
                <Button
                  variant={isActive("/admin/orders") ? "default" : "ghost"}
                  onClick={() => handleNavigate("/admin/orders")}
                  className="w-full justify-start"
                >
                  Orders
                </Button>
                
                <Button
                  variant={isActive("/admin/menu") ? "default" : "ghost"}
                  onClick={() => handleNavigate("/admin/menu")}
                  className="w-full justify-start"
                >
                  Menu
                </Button>
                
                <Button
                  variant={isActive("/admin/staff") ? "default" : "ghost"}
                  onClick={() => handleNavigate("/admin/staff")}
                  className="w-full justify-start"
                >
                  Staff
                </Button>
                
                <Button
                  variant={isActive("/admin/team") ? "default" : "ghost"}
                  onClick={() => handleNavigate("/admin/team")}
                  className="w-full justify-start"
                >
                  Team
                </Button>

                <div className="border-t pt-4 mt-4">
                  <Button 
                    variant="outline" 
                    onClick={handleSignOut} 
                    className="w-full justify-start gap-2"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
