import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ShoppingCart, Search, Plus, Minus } from "lucide-react";
import { Link } from "react-router-dom";

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
}

const Menu = () => {
  const [cart, setCart] = useState<{ [key: string]: number }>({});
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Mock menu data
  const menuItems: MenuItem[] = [
    {
      id: "1",
      name: "Classic Burger",
      description: "Juicy beef patty with fresh vegetables",
      price: 12.99,
      category: "Burgers",
      image: "🍔",
    },
    {
      id: "2",
      name: "Margherita Pizza",
      description: "Fresh mozzarella, tomatoes, and basil",
      price: 14.99,
      category: "Pizza",
      image: "🍕",
    },
    {
      id: "3",
      name: "Caesar Salad",
      description: "Crisp romaine with parmesan and croutons",
      price: 9.99,
      category: "Salads",
      image: "🥗",
    },
    {
      id: "4",
      name: "Sushi Platter",
      description: "Assorted fresh sushi and sashimi",
      price: 24.99,
      category: "Sushi",
      image: "🍣",
    },
    {
      id: "5",
      name: "Chicken Wings",
      description: "Crispy wings with your choice of sauce",
      price: 11.99,
      category: "Appetizers",
      image: "🍗",
    },
    {
      id: "6",
      name: "Pasta Carbonara",
      description: "Creamy pasta with bacon and parmesan",
      price: 13.99,
      category: "Pasta",
      image: "🍝",
    },
  ];

  const categories = ["All", ...Array.from(new Set(menuItems.map((item) => item.category)))];

  const filteredItems = menuItems.filter(
    (item) =>
      (selectedCategory === "All" || item.category === selectedCategory) &&
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const addToCart = (itemId: string) => {
    setCart((prev) => ({ ...prev, [itemId]: (prev[itemId] || 0) + 1 }));
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => {
      const newCart = { ...prev };
      if (newCart[itemId] > 1) {
        newCart[itemId]--;
      } else {
        delete newCart[itemId];
      }
      return newCart;
    });
  };

  const cartCount = Object.values(cart).reduce((sum, count) => sum + count, 0);
  const cartTotal = Object.entries(cart).reduce((sum, [itemId, count]) => {
    const item = menuItems.find((i) => i.id === itemId);
    return sum + (item?.price || 0) * count;
  }, 0);

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
              <ShoppingCart className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              DineSmart
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/cart">
              <Button className="relative gradient-primary text-white shadow-lg hover:shadow-glow transition-all">
                <ShoppingCart className="w-5 h-5 mr-2" />
                Cart
                {cartCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 bg-accent text-accent-foreground">
                    {cartCount}
                  </Badge>
                )}
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-12 text-center space-y-4">
            <h1 className="text-5xl font-bold">Our Menu</h1>
            <p className="text-xl text-muted-foreground">Discover delicious meals for every craving</p>
          </div>

          {/* Search and Filter */}
          <div className="mb-8 space-y-4">
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search menu..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category)}
                  className={selectedCategory === category ? "gradient-primary text-white" : ""}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {/* Menu Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {filteredItems.map((item) => (
              <Card key={item.id} className="overflow-hidden gradient-card hover:shadow-lg transition-all group">
                <div className="p-6 space-y-4">
                  <div className="text-6xl text-center">{item.image}</div>
                  <div className="space-y-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-xl font-bold">{item.name}</h3>
                        <Badge variant="secondary" className="mt-1">
                          {item.category}
                        </Badge>
                      </div>
                      <span className="text-2xl font-bold text-primary">${item.price}</span>
                    </div>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>

                  {cart[item.id] ? (
                    <div className="flex items-center justify-between bg-secondary rounded-lg p-2">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => removeFromCart(item.id)}
                        className="h-8 w-8"
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                      <span className="text-lg font-semibold">{cart[item.id]}</span>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => addToCart(item.id)}
                        className="h-8 w-8"
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  ) : (
                    <Button
                      onClick={() => addToCart(item.id)}
                      className="w-full gradient-primary text-white"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add to Cart
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>

          {/* Cart Summary */}
          {cartCount > 0 && (
            <Card className="fixed bottom-6 left-1/2 -translate-x-1/2 p-6 gradient-card shadow-2xl max-w-md w-full mx-4 animate-slide-up">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-sm text-muted-foreground">Total ({cartCount} items)</div>
                  <div className="text-3xl font-bold text-primary">${cartTotal.toFixed(2)}</div>
                </div>
                <Link to="/checkout">
                  <Button size="lg" className="gradient-primary text-white shadow-lg hover:shadow-glow transition-all">
                    Checkout
                  </Button>
                </Link>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Menu;
