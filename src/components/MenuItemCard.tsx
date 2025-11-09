import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Star, Plus } from "lucide-react";
import { ReviewDialog } from "./ReviewDialog";
import { toast } from "sonner";

interface MenuItemCardProps {
  item: {
    id: string;
    name: string;
    description: string;
    price: number;
    category: string;
    image: string;
    rating: number;
    reviewCount: number;
  };
  onAddToCart: (itemId: string) => void;
  onReviewUpdate?: () => void;
}

export function MenuItemCard({ item, onAddToCart, onReviewUpdate }: MenuItemCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [favoriteId, setFavoriteId] = useState<string | null>(null);
  const [user, setUser] = useState<any>(null);
  const [localRating, setLocalRating] = useState(item.rating);
  const [localReviewCount, setLocalReviewCount] = useState(item.reviewCount);

  useEffect(() => {
    checkFavoriteStatus();
  }, [item.id]);

  useEffect(() => {
    setLocalRating(item.rating);
    setLocalReviewCount(item.reviewCount);
  }, [item.rating, item.reviewCount]);

  const checkFavoriteStatus = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setUser(user);
    
    if (!user) return;

    const { data } = await supabase
      .from("favorites")
      .select("id")
      .eq("user_id", user.id)
      .eq("menu_item_id", item.id)
      .maybeSingle();

    if (data) {
      setIsFavorite(true);
      setFavoriteId(data.id);
    }
  };

  const handleReviewSubmitted = async () => {
    const { data } = await supabase
      .from("menu_items")
      .select("rating, review_count")
      .eq("id", item.id)
      .single();
    
    if (data) {
      setLocalRating(data.rating || item.rating);
      setLocalReviewCount(data.review_count || item.reviewCount);
    }
    
    onReviewUpdate?.();
  };

  const toggleFavorite = async () => {
    if (!user) {
      toast.error("Please sign in to save favorites");
      return;
    }

    if (isFavorite && favoriteId) {
      const { error } = await supabase
        .from("favorites")
        .delete()
        .eq("id", favoriteId);

      if (error) {
        toast.error("Failed to remove from favorites");
      } else {
        setIsFavorite(false);
        setFavoriteId(null);
        toast.success("Removed from favorites");
      }
    } else {
      const { data, error } = await supabase
        .from("favorites")
        .insert({ user_id: user.id, menu_item_id: item.id })
        .select()
        .single();

      if (error) {
        toast.error("Failed to add to favorites");
      } else {
        setIsFavorite(true);
        setFavoriteId(data.id);
        toast.success("Added to favorites");
      }
    }
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all group">
      <div className="relative">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <Button
          size="icon"
          variant="secondary"
          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={toggleFavorite}
        >
          <Heart
            className={`w-5 h-5 ${
              isFavorite ? "text-destructive fill-destructive" : ""
            }`}
          />
        </Button>
        <Badge className="absolute top-2 left-2 bg-primary text-primary-foreground">
          {item.category}
        </Badge>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-lg">{item.name}</h3>
          <span className="text-xl font-bold text-primary">${item.price.toFixed(2)}</span>
        </div>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {item.description}
        </p>
        <div className="flex items-center gap-2 mb-4">
          <Star className="w-4 h-4 fill-warning text-warning" />
          <span className="font-semibold">{localRating.toFixed(1)}</span>
          <span className="text-sm text-muted-foreground">
            ({localReviewCount} reviews)
          </span>
        </div>
        <div className="flex gap-2">
          <Button
            size="sm"
            className="flex-1"
            onClick={() => onAddToCart(item.id)}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add to Cart
          </Button>
          <ReviewDialog
            menuItemId={item.id}
            menuItemName={item.name}
            onReviewSubmitted={handleReviewSubmitted}
          />
        </div>
      </div>
    </Card>
  );
}
