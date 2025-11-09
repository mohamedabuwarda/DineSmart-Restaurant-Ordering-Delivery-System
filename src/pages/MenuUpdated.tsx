import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ShoppingCart, Search, Plus, Minus, ArrowLeft, X, Heart } from "lucide-react";
import { MenuItemCard } from "@/components/MenuItemCard";
import { getMenuItemImage } from "@/lib/menuImages";
import menuHero from "@/assets/menu-hero.jpg";
import menuCta from "@/assets/menu-cta.jpg";
import { toast } from "sonner";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  reviewCount: number;
}

const Menu = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState<{ [key: string]: number }>({});
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<string[]>(["All"]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMenuItems();
  }, []);

  const fetchMenuItems = async () => {
    try {
      const { data, error } = await supabase
        .from("menu_items")
        .select(`
          id,
          name,
          description,
          price,
          rating,
          review_count,
          image_url,
          menu_categories (name)
        `)
        .eq("is_available", true);

      if (error) throw error;

      const items: MenuItem[] = data.map((item: any) => ({
        id: item.id,
        name: item.name,
        description: item.description,
        price: item.price,
        category: item.menu_categories?.name || "Other",
        image: getMenuItemImage(item.name, item.image_url),
        rating: item.rating || 4.5,
        reviewCount: item.review_count || 0,
      }));

      setMenuItems(items);
      
      const uniqueCategories = ["All", ...Array.from(new Set(items.map(item => item.category)))];
      setCategories(uniqueCategories);
    } catch (error) {
      console.error("Error fetching menu items:", error);
      toast.error("Failed to load menu items");
    } finally {
      setLoading(false);
    }
  };

  const filteredItems = menuItems.filter(
    (item) =>
      (selectedCategory === "All" || item.category === selectedCategory) &&
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const addToCart = (itemId: string) => {
    setCart({ ...cart, [itemId]: (cart[itemId] || 0) + 1 });
    toast.success("Added to cart");
  };

  const removeFromCart = (itemId: string) => {
    if (cart[itemId] > 1) {
      setCart({ ...cart, [itemId]: cart[itemId] - 1 });
    } else {
      const newCart = { ...cart };
      delete newCart[itemId];
      setCart(newCart);
    }
  };

  const cartTotal = Object.entries(cart).reduce((total, [itemId, quantity]) => {
    const item = menuItems.find((i) => i.id === itemId);
    return total + (item?.price || 0) * quantity;
  }, 0);

  const cartItemsCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-card border-b backdrop-blur-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
                <span className="text-2xl">🍽️</span>
              </div>
              <span className="font-bold text-xl">DineSmart</span>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={() => navigate("/favorites")}>
                <Heart className="w-5 h-5 mr-2" />
                Favorites
              </Button>
              <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="relative">
                    <ShoppingCart className="w-5 h-5" />
                    {cartItemsCount > 0 && (
                      <Badge className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0 flex items-center justify-center">
                        {cartItemsCount}
                      </Badge>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent className="w-full sm:max-w-lg">
                  <SheetHeader>
                    <SheetTitle>Your Cart ({cartItemsCount} items)</SheetTitle>
                  </SheetHeader>
                  <div className="mt-8 flex flex-col gap-4">
                    {Object.entries(cart).length === 0 ? (
                      <div className="text-center py-8 text-muted-foreground">
                        Your cart is empty
                      </div>
                    ) : (
                      <>
                        <div className="flex-1 overflow-y-auto space-y-4">
                          {Object.entries(cart).map(([itemId, quantity]) => {
                            const item = menuItems.find((i) => i.id === itemId);
                            if (!item) return null;
                            return (
                              <Card key={itemId} className="p-4">
                                <div className="flex gap-4">
                                  <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-20 h-20 object-cover rounded-md"
                                  />
                                  <div className="flex-1">
                                    <div className="flex justify-between items-start mb-2">
                                      <div>
                                        <h4 className="font-semibold">{item.name}</h4>
                                        <p className="text-sm text-muted-foreground">{item.category}</p>
                                      </div>
                                      <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => {
                                          const newCart = { ...cart };
                                          delete newCart[itemId];
                                          setCart(newCart);
                                        }}
                                      >
                                        <X className="w-4 h-4" />
                                      </Button>
                                    </div>
                                    <div className="flex items-center justify-between">
                                      <div className="flex items-center gap-2">
                                        <Button
                                          size="sm"
                                          variant="outline"
                                          onClick={() => removeFromCart(itemId)}
                                        >
                                          <Minus className="w-4 h-4" />
                                        </Button>
                                        <span className="font-semibold w-8 text-center">{quantity}</span>
                                        <Button
                                          size="sm"
                                          onClick={() => addToCart(itemId)}
                                        >
                                          <Plus className="w-4 h-4" />
                                        </Button>
                                      </div>
                                      <span className="font-bold text-primary">
                                        ${(item.price * quantity).toFixed(2)}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              </Card>
                            );
                          })}
                        </div>
                        <div className="border-t pt-4 space-y-4">
                          <div className="flex justify-between items-center text-lg font-bold">
                            <span>Total</span>
                            <span className="text-primary">${cartTotal.toFixed(2)}</span>
                          </div>
                          <Link to="/auth" className="block">
                            <Button size="lg" className="w-full">
                              <ShoppingCart className="w-5 h-5 mr-2" />
                              Proceed to Checkout
                            </Button>
                          </Link>
                        </div>
                      </>
                    )}
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </nav>

      {/* Header Section */}
      <section 
        className="relative py-32 text-white overflow-hidden"
        style={{
          backgroundImage: `url(${menuHero})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-8 max-w-4xl mx-auto border border-white/10">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 drop-shadow-lg">Browse Our Menu</h1>
            <p className="text-xl max-w-2xl mx-auto drop-shadow-md font-medium">
              Delicious dishes from top restaurants, delivered fresh to your door
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <div className="container mx-auto px-4 py-8">
        <div className="relative flex-1 mb-8">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
          <Input
            placeholder="Search menu items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {categories.map((category) => (
            <Badge
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              className={`cursor-pointer whitespace-nowrap ${
                selectedCategory === category ? "bg-primary text-primary-foreground" : ""
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Badge>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-24">
          {filteredItems.map((item) => (
            <MenuItemCard 
              key={item.id} 
              item={item} 
              onAddToCart={addToCart}
              onReviewUpdate={fetchMenuItems}
            />
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-muted-foreground">No items found matching your search.</p>
          </div>
        )}
      </div>

      {/* CTA Section */}
      <section 
        className="relative py-24 text-white overflow-hidden mt-16"
        style={{
          backgroundImage: `url(${menuCta})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/70 to-black/80" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-10 border border-white/10">
              <h2 className="text-5xl font-bold mb-6 drop-shadow-lg">Ready to Order?</h2>
              <p className="text-xl mb-10 drop-shadow-md font-medium">
                Join thousands of satisfied customers and get your favorite dishes delivered to your doorstep
              </p>
              <div className="flex gap-6 justify-center flex-wrap">
                <Link to="/auth">
                  <Button size="lg" className="bg-white text-primary hover:bg-white/90 text-lg px-10 py-6 shadow-2xl hover:shadow-glow transition-all hover:scale-105">
                    Sign Up Now
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" className="bg-white/10 backdrop-blur-sm border-2 border-white hover:bg-white hover:text-primary font-semibold text-lg px-10 py-6 shadow-2xl transition-all hover:scale-105 text-white">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cart Summary */}
      {cartItemsCount > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-card border-t shadow-lg z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground">
                  {cartItemsCount} item{cartItemsCount > 1 ? "s" : ""} in cart
                </div>
                <div className="text-2xl font-bold text-primary">
                  ${cartTotal.toFixed(2)}
                </div>
              </div>
              <Button 
                size="lg" 
                className="gradient-primary text-white"
                onClick={() => {
                  const cartItems = filteredItems
                    .filter(item => cart[item.id] > 0)
                    .map(item => ({
                      ...item,
                      quantity: cart[item.id]
                    }));
                  navigate("/checkout", { 
                    state: { 
                      cart: cartItems, 
                      total: cartTotal 
                    } 
                  });
                }}
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Checkout
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Menu;
