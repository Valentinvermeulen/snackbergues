import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Julie",
    rating: 5,
    comment: "Les frites sont incroyables, on sent la qualité ! La double cuisson fait vraiment la différence.",
    avatar: "👩‍🦰"
  },
  {
    name: "Mehdi",
    rating: 5,
    comment: "Le Kap Saloon est une tuerie, j'y retourne demain. Généreux et savoureux !",
    avatar: "👨‍🦱"
  },
  {
    name: "Marie",
    rating: 5,
    comment: "Burger Ch'ti au top ! Le maroilles avec les oignons frits, c'est un régal du Nord.",
    avatar: "👩‍🦳"
  },
  {
    name: "Antoine",
    rating: 4,
    comment: "Service rapide et accueil chaleureux. Les tacos sont bien garnis, je recommande !",
    avatar: "👨‍🦲"
  }
];

const CustomerReviews = () => {
  return (
    <section className="py-20 section-gradient">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Ils ont goûté, ils adorent !</h2>
          <p className="text-xl text-muted-foreground">L'avis de nos clients compte pour nous</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, index) => (
            <Card key={index} className="p-6 text-center shadow-card hover:shadow-elegant transition-smooth">
              <div className="mb-4">
                <div className="text-4xl mb-2">{review.avatar}</div>
                <h4 className="font-bold text-lg text-foreground">{review.name}</h4>
              </div>
              
              <div className="flex justify-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < review.rating
                        ? 'fill-golden text-golden'
                        : 'text-muted-foreground'
                    }`}
                  />
                ))}
              </div>
              
              <p className="text-muted-foreground italic leading-relaxed">
                "{review.comment}"
              </p>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-2 bg-primary/10 rounded-full px-6 py-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-golden text-golden" />
              ))}
            </div>
            <span className="font-bold text-foreground">4.8/5</span>
            <span className="text-muted-foreground">• Basé sur 47 avis</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;