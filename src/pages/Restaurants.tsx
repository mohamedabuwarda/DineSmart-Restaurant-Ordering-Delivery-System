import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Star, MapPin, Phone } from "lucide-react";
import MainHeader from "@/components/MainHeader";

export default function Restaurants() {
  const [restaurants, setRestaurants] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    const { data } = await supabase
      .from("restaurants")
      .select("*")
      .eq("is_active", true)
      .order("name");
    
    setRestaurants(data || []);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <MainHeader />

      <section className="relative py-20 bg-gradient-to-b from-primary/10 to-background">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4 gradient-text">Our Restaurant Partners</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover amazing restaurants and cuisines in your area
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i} className="animate-pulse">
                  <div className="h-48 bg-muted"></div>
                  <CardHeader>
                    <div className="h-6 bg-muted rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-muted rounded w-1/2"></div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          ) : restaurants.length === 0 ? (
            <Card className="max-w-md mx-auto">
              <CardContent className="pt-6 text-center">
                <p className="text-muted-foreground mb-4">No restaurants available yet</p>
                <Link to="/menu">
                  <Button>Browse Menu</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {restaurants.map((restaurant) => (
                <Card key={restaurant.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  {restaurant.image_url && (
                    <img
                      src={restaurant.image_url}
                      alt={restaurant.name}
                      className="w-full h-48 object-cover"
                    />
                  )}
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      {restaurant.name}
                      <span className="flex items-center text-sm text-yellow-500">
                        <Star className="h-4 w-4 fill-current mr-1" />
                        4.5
                      </span>
                    </CardTitle>
                    <CardDescription className="line-clamp-2">
                      {restaurant.description || "Delicious food delivered to your door"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {restaurant.address && (
                      <p className="text-sm flex items-center gap-2 text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        {restaurant.address}
                      </p>
                    )}
                    {restaurant.phone && (
                      <p className="text-sm flex items-center gap-2 text-muted-foreground">
                        <Phone className="h-4 w-4" />
                        {restaurant.phone}
                      </p>
                    )}
                    <Link to="/menu">
                      <Button className="w-full mt-4">View Menu</Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}