import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Clock, TrendingUp, Users, Star } from "lucide-react";
import { Link } from "react-router-dom";
import heroFood from "@/assets/hero-food.jpg";
import MainHeader from "@/components/MainHeader";

const Index = () => {
  return (
    <div className="min-h-screen">
      <MainHeader />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-10 pointer-events-none"></div>
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-slide-up">
              <Badge className="gradient-accent text-accent-foreground">
                #1 Restaurant Ordering Platform
              </Badge>
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                Delicious Food
                <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Delivered Fast
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg">
                Order from your favorite restaurants and get it delivered to your doorstep. Fast, fresh, and hassle-free.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="gradient-primary text-white shadow-lg hover:shadow-glow transition-all text-lg px-8" asChild>
                  <Link to="/menu">Browse Menu</Link>
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8" asChild>
                  <Link to="/auth">Get Started</Link>
                </Button>
              </div>
              <div className="flex items-center gap-8 pt-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">500+</div>
                  <div className="text-sm text-muted-foreground">Restaurants</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">50k+</div>
                  <div className="text-sm text-muted-foreground">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">4.8</div>
                  <div className="text-sm text-muted-foreground flex items-center gap-1">
                    <Star className="w-4 h-4 fill-primary text-primary" />
                    Rating
                  </div>
                </div>
              </div>
            </div>
            <div className="relative animate-fade-in">
              <div className="absolute inset-0 gradient-primary opacity-20 blur-3xl pointer-events-none"></div>
              <img
                src={heroFood}
                alt="Delicious food"
                className="relative rounded-3xl shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <Badge className="gradient-accent text-accent-foreground">Features</Badge>
            <h2 className="text-4xl lg:text-5xl font-bold">Why Choose DineSmart?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need for a seamless food ordering experience
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Clock,
                title: "Fast Delivery",
                description: "Get your food delivered in under 30 minutes with real-time tracking",
              },
              {
                icon: Users,
                title: "Professional Staff",
                description: "Expert chefs and trained delivery drivers ensuring quality service",
              },
              {
                icon: TrendingUp,
                title: "Real-time Updates",
                description: "Track your order from kitchen to doorstep with live notifications",
              },
              {
                icon: Star,
                title: "Quality Food",
                description: "Partnered with top-rated restaurants for the best dining experience",
              },
              {
                icon: ShoppingCart,
                title: "Easy Ordering",
                description: "Simple, intuitive interface to browse and order your favorites",
              },
              {
                icon: Clock,
                title: "24/7 Support",
                description: "Round-the-clock customer service for any questions or concerns",
              },
            ].map((feature, index) => (
              <Card
                key={index}
                className="p-8 gradient-card hover:shadow-lg transition-all group cursor-pointer animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center mb-6 group-hover:shadow-glow transition-all">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-10"></div>
        <div className="container mx-auto px-4 relative">
          <Card className="p-12 gradient-card text-center max-w-4xl mx-auto shadow-2xl">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Ready to Order?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied customers enjoying delicious meals delivered to their doorstep
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/menu">
                <Button size="lg" className="gradient-primary text-white shadow-lg hover:shadow-glow transition-all text-lg px-8">
                  Start Ordering Now
                </Button>
              </Link>
              <Link to="/auth">
                <Button size="lg" variant="outline" className="text-lg px-8">
                  Create Account
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary/50 py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                <ShoppingCart className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">DineSmart</span>
            </div>
            <p className="text-muted-foreground">
              © 2024 DineSmart. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
