import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import teamChef from "@/assets/team-chef.jpg";
import teamManager from "@/assets/team-manager.jpg";
import teamSousChef from "@/assets/team-sous-chef.jpg";
import teamPastryChef from "@/assets/team-pastry-chef.jpg";
import teamWaiter from "@/assets/team-waiter.jpg";
import teamItalianChef from "@/assets/team-italian-chef.jpg";
import MainHeader from "@/components/MainHeader";

const teamMembers = [
  {
    name: "Marcus Anderson",
    role: "Executive Chef",
    image: teamChef,
    bio: "With over 15 years of culinary excellence, Marcus brings Michelin-starred expertise to every dish.",
    specialty: "French Cuisine"
  },
  {
    name: "Sarah Mitchell",
    role: "Restaurant Manager",
    image: teamManager,
    bio: "Sarah ensures every guest experience is exceptional with her attention to detail and warm hospitality.",
    specialty: "Guest Relations"
  },
  {
    name: "David Chen",
    role: "Sous Chef",
    image: teamSousChef,
    bio: "David's innovative techniques and passion for flavor create unforgettable culinary experiences.",
    specialty: "Asian Fusion"
  },
  {
    name: "Emma Laurent",
    role: "Pastry Chef",
    image: teamPastryChef,
    bio: "Emma's exquisite desserts are works of art that delight both the eyes and palate.",
    specialty: "French Pastries"
  },
  {
    name: "James Parker",
    role: "Head Waiter",
    image: teamWaiter,
    bio: "James leads our service team with professionalism and ensures impeccable dining service.",
    specialty: "Fine Dining Service"
  },
  {
    name: "Maya Johnson",
    role: "Italian Chef",
    image: teamItalianChef,
    bio: "Maya brings authentic Italian culinary traditions to every dish, creating memorable dining experiences.",
    specialty: "Italian Cuisine"
  }
];

export default function Team() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <MainHeader />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20">
        <div className="absolute inset-0 gradient-hero opacity-10 pointer-events-none"></div>
        <div className="container mx-auto px-4">
          <Button 
            variant="ghost" 
            onClick={() => navigate(-1)}
            className="mb-6"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <div className="text-center max-w-3xl mx-auto space-y-6 animate-slide-up">
            <Badge className="gradient-accent text-accent-foreground">
              Meet Our Team
            </Badge>
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
              The Passionate People
              <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Behind Every Dish
              </span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Our dedicated team of culinary experts and hospitality professionals work together to create unforgettable dining experiences
            </p>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card 
                key={index}
                className="overflow-hidden group hover:shadow-2xl transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden aspect-square">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <CardContent className="p-6 space-y-3">
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold">{member.name}</h3>
                    <Badge variant="secondary" className="font-medium">
                      {member.role}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {member.bio}
                  </p>
                  <div className="pt-2">
                    <p className="text-sm font-medium text-primary">
                      Specialty: {member.specialty}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <Card className="p-12 gradient-card text-center max-w-4xl mx-auto shadow-2xl">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Experience Excellence
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Our team is ready to serve you. Come taste the difference that passion and expertise make.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/menu">
                <Button size="lg" className="gradient-primary text-white shadow-lg hover:shadow-glow transition-all text-lg px-8">
                  View Our Menu
                </Button>
              </Link>
              <Link to="/restaurants">
                <Button size="lg" variant="outline" className="text-lg px-8">
                  Find Our Locations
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
}
