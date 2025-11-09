import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heart, ArrowLeft, ShoppingCart, Star } from "lucide-react";
import { toast } from "sonner";

interface FavoriteItem {
  id: string;
  menu_item_id: string;
  menu_items: {
    id: string;
    name: string;
    description: string;
    price: number;
    image_url: string;
    rating: number;
    review_count: number;
    category_id: string;
  };
}

export default function Favorites() {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    checkUserAndFetchFavorites();
  }, []);

  const checkUserAndFetchFavorites = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      navigate("/auth");
      return;
    }

    setUser(user);
    await fetchFavorites();
  };

  const fetchFavorites = async () => {
    const { data, error } = await supabase
      .from("favorites")
      .select(`
        id,
        menu_item_id,
        menu_items (
          id,
          name,
          description,
          price,
          image_url,
          rating,
          review_count,
          category_id
        )
      `)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching favorites:", error);
      toast.error("Failed to load favorites");
    } else {
      setFavorites(data || []);
    }
    setLoading(false);
  };

  const removeFavorite = async (favoriteId: string) => {
    const { error } = await supabase
      .from("favorites")
      .delete()
      .eq("id", favoriteId);

    if (error) {
      toast.error("Failed to remove from favorites");
    } else {
      toast.success("Removed from favorites");
      setFavorites(favorites.filter((f) => f.id !== favoriteId));
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Button variant="ghost" onClick={() => navigate("/menu")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Menu
          </Button>
          <h1 className="text-2xl font-bold gradient-text">DineSmart</h1>
          <Button variant="ghost" onClick={() => navigate("/dashboard")}>
            Dashboard
          </Button>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
            <Heart className="w-10 h-10 text-destructive fill-destructive" />
            My Favorites
          </h1>
          <p className="text-muted-foreground">Your saved menu items</p>
        </div>

        {favorites.length === 0 ? (
          <div className="text-center py-16">
            <Heart className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h2 className="text-2xl font-semibold mb-2">No favorites yet</h2>
            <p className="text-muted-foreground mb-6">Start adding your favorite dishes!</p>
            <Button onClick={() => navigate("/menu")}>
              Browse Menu
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favorites.map((favorite) => (
              <Card key={favorite.id} className="overflow-hidden hover:shadow-lg transition-all">
                <div className="relative">
                  <img
                    src={favorite.menu_items.image_url || "/placeholder.svg"}
                    alt={favorite.menu_items.name}
                    className="w-full h-48 object-cover"
                  />
                  <Button
                    size="icon"
                    variant="secondary"
                    className="absolute top-2 right-2"
                    onClick={() => removeFavorite(favorite.id)}
                  >
                    <Heart className="w-5 h-5 text-destructive fill-destructive" />
                  </Button>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2">{favorite.menu_items.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {favorite.menu_items.description}
                  </p>
                  <div className="flex items-center gap-2 mb-3">
                    <Star className="w-4 h-4 fill-warning text-warning" />
                    <span className="font-semibold">{favorite.menu_items.rating?.toFixed(1) || "4.5"}</span>
                    <span className="text-sm text-muted-foreground">
                      ({favorite.menu_items.review_count || 0} reviews)
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary">
                      ${favorite.menu_items.price}
                    </span>
                    <Button size="sm">
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
