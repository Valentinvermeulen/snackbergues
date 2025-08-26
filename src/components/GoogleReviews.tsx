import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { Card } from "@/components/ui/card";

interface Review {
  name: string;
  rating: number;
  comment: string;
  date: string;
}

const reviews: Review[] = [
  {
    name: "Julie M.",
    rating: 5,
    comment: "Les meilleures frites de Bergues ! Double cuisson parfaite, elles sont dorées et croustillantes. Le Kap Saloon est délicieux !",
    date: "Il y a 2 jours"
  },
  {
    name: "Mehdi B.",
    rating: 5,
    comment: "Le Kap Saloon est une tuerie, j'y retourne demain ! Portions généreuses et prix corrects. Service rapide et sympa.",
    date: "Il y a 1 semaine"
  },
  {
    name: "Sophie L.",
    rating: 5,
    comment: "Accueil chaleureux dans l'esprit Ch'ti ! Les tacos maison sont excellents, bien garnis. Vraiment authentique !",
    date: "Il y a 3 jours"
  },
  {
    name: "Thomas D.",
    rating: 4,
    comment: "Super snack au cœur de Bergues. Les frites belges valent le détour, comme dans le film ! Ambiance conviviale.",
    date: "Il y a 5 jours"
  }
];

export const GoogleReviews = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const currentReview = reviews[currentIndex];
  const averageRating = (reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length).toFixed(1);

  return (
    <div className="w-full max-w-lg mx-auto">
      <div className="text-center mb-4">
        <div className="flex items-center justify-center space-x-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-golden text-golden" />
          ))}
        </div>
        <p className="text-white/90 font-semibold text-lg">{averageRating}/5 • {reviews.length} avis Google</p>
      </div>

      <Card className="p-6 bg-white/10 backdrop-blur-sm border-white/20 text-white min-h-[180px] relative overflow-hidden">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-lg">{currentReview.name}</h4>
            <div className="flex items-center space-x-1">
              {[...Array(currentReview.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-golden text-golden" />
              ))}
            </div>
          </div>
          
          <p className="text-white/90 leading-relaxed italic">
            "{currentReview.comment}"
          </p>
          
          <p className="text-white/70 text-sm">{currentReview.date}</p>
        </div>

        {/* Indicateurs */}
        <div className="flex justify-center space-x-2 mt-4">
          {reviews.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-smooth ${
                index === currentIndex ? 'bg-golden' : 'bg-white/30'
              }`}
              aria-label={`Voir l'avis ${index + 1}`}
            />
          ))}
        </div>
      </Card>
    </div>
  );
};