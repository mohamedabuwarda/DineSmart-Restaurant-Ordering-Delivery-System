import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChefHat, Heart, Award, Users, Clock, Star } from "lucide-react";
import aboutHero from "@/assets/about-hero.jpg";
import aboutCustomers from "@/assets/about-customers.jpg";
import aboutDelivery from "@/assets/about-delivery.jpg";
import aboutCta from "@/assets/about-cta.jpg";
import MainHeader from "@/components/MainHeader";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <MainHeader />

      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden pt-20">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${aboutHero})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70"></div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-6xl md:text-7xl font-bold mb-6 text-white animate-fade-in">Our Story</h1>
            <p className="text-xl md:text-2xl text-white/90 font-medium animate-slide-up">
              Bringing delicious food and exceptional service to your doorstep since 2020
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section with Image */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl order-2 md:order-1 animate-scale-in">
            <img 
              src={aboutCustomers} 
              alt="Happy customers enjoying food" 
              className="w-full h-[400px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
          </div>
          <div className="order-1 md:order-2 animate-fade-in">
            <h2 className="text-5xl font-bold mb-6 gradient-primary bg-clip-text text-transparent">Who We Are</h2>
            <p className="text-lg mb-6 leading-relaxed text-foreground/80">
              DineSmart was born from a simple idea: great food should be accessible to everyone, 
              anywhere, anytime. We've partnered with the finest restaurants in the city to bring 
              you a diverse selection of cuisines, all delivered with care and speed.
            </p>
            <p className="text-lg leading-relaxed text-foreground/80">
              Our platform connects food lovers with exceptional restaurants, professional delivery 
              drivers, and a seamless ordering experience. We believe that every meal should be 
              memorable, whether you're dining in or enjoying food in the comfort of your home.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-gradient-to-b from-muted/50 to-background py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-5xl font-bold mb-4 text-center animate-fade-in">Our Values</h2>
          <p className="text-center text-muted-foreground mb-16 text-lg">What makes us different</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="p-8 text-center hover:shadow-2xl hover:scale-105 transition-all duration-300 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20 group animate-fade-in">
              <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-2xl group-hover:scale-110 transition-all">
                <Heart className="w-10 h-10 text-primary drop-shadow-lg" strokeWidth={2.5} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Quality First</h3>
              <p className="text-foreground/70 leading-relaxed">
                We partner only with restaurants that share our commitment to excellence and quality ingredients.
              </p>
            </Card>

            <Card className="p-8 text-center hover:shadow-2xl hover:scale-105 transition-all duration-300 bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20 group animate-fade-in" style={{animationDelay: '0.1s'}}>
              <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-2xl group-hover:scale-110 transition-all">
                <Clock className="w-10 h-10 text-accent drop-shadow-lg" strokeWidth={2.5} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Fast Delivery</h3>
              <p className="text-foreground/70 leading-relaxed">
                Your time matters. We ensure your food arrives hot, fresh, and on time, every time.
              </p>
            </Card>

            <Card className="p-8 text-center hover:shadow-2xl hover:scale-105 transition-all duration-300 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20 group animate-fade-in" style={{animationDelay: '0.2s'}}>
              <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-2xl group-hover:scale-110 transition-all">
                <Users className="w-10 h-10 text-primary drop-shadow-lg" strokeWidth={2.5} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Customer Focus</h3>
              <p className="text-foreground/70 leading-relaxed">
                Your satisfaction is our priority. We're here 24/7 to ensure you have the best experience.
              </p>
            </Card>

            <Card className="p-8 text-center hover:shadow-2xl hover:scale-105 transition-all duration-300 bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20 group animate-fade-in" style={{animationDelay: '0.3s'}}>
              <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-2xl group-hover:scale-110 transition-all">
                <ChefHat className="w-10 h-10 text-accent drop-shadow-lg" strokeWidth={2.5} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Expert Chefs</h3>
              <p className="text-foreground/70 leading-relaxed">
                We work with professional chefs and restaurants that take pride in every dish they create.
              </p>
            </Card>

            <Card className="p-8 text-center hover:shadow-2xl hover:scale-105 transition-all duration-300 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20 group animate-fade-in" style={{animationDelay: '0.4s'}}>
              <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-2xl group-hover:scale-110 transition-all">
                <Award className="w-10 h-10 text-primary drop-shadow-lg" strokeWidth={2.5} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Award Winning</h3>
              <p className="text-foreground/70 leading-relaxed">
                Recognized for excellence in food delivery and customer service across the region.
              </p>
            </Card>

            <Card className="p-8 text-center hover:shadow-2xl hover:scale-105 transition-all duration-300 bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20 group animate-fade-in" style={{animationDelay: '0.5s'}}>
              <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-2xl group-hover:scale-110 transition-all">
                <Star className="w-10 h-10 text-accent drop-shadow-lg" strokeWidth={2.5} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Highly Rated</h3>
              <p className="text-foreground/70 leading-relaxed">
                Thousands of 5-star reviews from satisfied customers who trust us with their meals.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section with Delivery Image */}
      <section className="relative py-20 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${aboutDelivery})` }}
        ></div>
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-5xl font-bold mb-4 text-center animate-fade-in">By The Numbers</h2>
          <p className="text-center text-muted-foreground mb-16 text-lg">Our achievements in numbers</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="text-center bg-card/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow">
              <div className="text-6xl font-bold gradient-primary bg-clip-text text-transparent mb-3">500+</div>
              <p className="text-muted-foreground font-medium">Partner Restaurants</p>
            </div>
            <div className="text-center bg-card/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow">
              <div className="text-6xl font-bold gradient-primary bg-clip-text text-transparent mb-3">50K+</div>
              <p className="text-muted-foreground font-medium">Happy Customers</p>
            </div>
            <div className="text-center bg-card/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow">
              <div className="text-6xl font-bold gradient-primary bg-clip-text text-transparent mb-3">4.9</div>
              <p className="text-muted-foreground font-medium">Average Rating</p>
            </div>
            <div className="text-center bg-card/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow">
              <div className="text-6xl font-bold gradient-primary bg-clip-text text-transparent mb-3">30min</div>
              <p className="text-muted-foreground font-medium">Avg Delivery Time</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 text-white overflow-hidden min-h-[500px] flex items-center">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${aboutCta})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/70 to-black/80"></div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 drop-shadow-2xl animate-fade-in">Ready to Order?</h2>
            <p className="text-xl md:text-2xl mb-10 drop-shadow-lg font-medium animate-slide-up">
              Join thousands of satisfied customers and experience the DineSmart difference
            </p>
            <div className="flex gap-6 justify-center flex-wrap animate-scale-in">
              <Link to="/menu">
                <Button size="lg" className="gradient-primary text-white text-lg px-10 py-6 shadow-2xl hover:shadow-glow hover:scale-105 transition-all">
                  Browse Menu
                </Button>
              </Link>
              <Link to="/auth">
                <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm border-2 border-white text-white hover:bg-white hover:text-primary font-semibold text-lg px-10 py-6 shadow-2xl hover:scale-105 transition-all">
                  Create Account
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center">
              <span className="text-xl">🍽️</span>
            </div>
            <span className="font-bold text-lg">DineSmart</span>
          </div>
          <p className="text-muted-foreground">© 2025 DineSmart. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default About;
