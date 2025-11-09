import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, LayoutDashboard, Users, UsersRound, ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import AdminHeader from "@/components/AdminHeader";
import adminMenuImg from "@/assets/admin-menu.jpg";
import adminDashboardImg from "@/assets/admin-dashboard.jpg";
import adminStaffImg from "@/assets/admin-staff.jpg";
import adminTeamImg from "@/assets/admin-team.jpg";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAdminAccess();
  }, []);

  const checkAdminAccess = async () => {
    console.log("Checking admin access...");
    const { data: { user } } = await supabase.auth.getUser();
    
    console.log("User:", user);
    
    if (!user) {
      console.log("No user found, redirecting to auth");
      navigate("/auth");
      return;
    }

    const { data: roleData, error } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", user.id)
      .eq("role", "admin")
      .maybeSingle();

    console.log("Role data:", roleData);
    console.log("Role error:", error);

    if (!roleData) {
      console.log("No admin role found, redirecting to auth");
      toast.error("Access denied - Admin only");
      navigate("/auth");
      return;
    }

    console.log("Admin access granted!");
    setLoading(false);
  };

  const managementSections = [
    {
      title: "Menu Management",
      description: "Manage menu items, categories, prices, and availability",
      icon: LayoutDashboard,
      path: "/admin/menu",
      image: adminMenuImg,
      gradient: "from-orange-500 to-red-500"
    },
    {
      title: "Orders & Analytics",
      description: "View analytics, sales reports, and business insights",
      icon: ShoppingCart,
      path: "/admin/orders",
      image: adminDashboardImg,
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      title: "Staff Management",
      description: "Manage staff roles, permissions, and user accounts",
      icon: Users,
      path: "/admin/staff",
      image: adminStaffImg,
      gradient: "from-purple-500 to-pink-500"
    },
    {
      title: "Team Management",
      description: "Manage team member profiles and public team page",
      icon: UsersRound,
      path: "/admin/team",
      image: adminTeamImg,
      gradient: "from-green-500 to-emerald-500"
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
      <AdminHeader />

      {/* Hero Section */}
      <section className="pt-20 pb-12">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto space-y-4 animate-slide-up">
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              Welcome to
              <span className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient">
                Admin Control Center
              </span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Manage your restaurant operations, team, and content with ease
            </p>
          </div>
        </div>
      </section>

      {/* Management Cards Grid */}
      <section className="pb-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-7xl mx-auto">
            {managementSections.map((section, index) => (
              <Card 
                key={index}
                className="group overflow-hidden hover:shadow-2xl transition-all duration-500 animate-fade-in border-2 hover:border-primary/50"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={section.image}
                    alt={section.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent"></div>
                  <div className={`absolute top-4 right-4 w-16 h-16 rounded-2xl bg-gradient-to-br ${section.gradient} flex items-center justify-center shadow-xl`}>
                    <section.icon className="w-8 h-8 text-white" />
                  </div>
                </div>
                
                <CardContent className="p-8 space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">
                      {section.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {section.description}
                    </p>
                  </div>
                  
                  <Link to={section.path}>
                    <Button 
                      className="w-full gradient-primary text-white shadow-lg hover:shadow-glow transition-all group-hover:scale-105"
                      size="lg"
                    >
                      Access {section.title}
                      <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Stats Section */}
      <section className="py-12 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <Card className="p-8 gradient-card">
              <div className="text-center space-y-4">
                <h2 className="text-3xl font-bold">
                  Everything You Need in One Place
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Streamline your restaurant management with our comprehensive admin tools. 
                  From menu updates to team coordination, we've got you covered.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;
