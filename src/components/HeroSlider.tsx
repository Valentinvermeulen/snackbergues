import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import fritesImage from "@/assets/frites-belges-realistic.jpg";
import burgerImage from "@/assets/burger-chti-realistic.jpg";
import tacosImage from "@/assets/tacos-realistic.png";
import kapSaloonImage from "@/assets/kap-saloon-realistic.png";
import kebabImage from "@/assets/kebab-realistic.png";

const slides = [
  {
    image: fritesImage,
    title: "Friterie & Snack",
    subtitle: "Le meilleur des deux mondes",
    description: "Nos frites belges authentiques et nos spécialités snack : kebabs, burgers, tacos... Pour le plaisir de nos clients !"
  },
  {
    image: burgerImage,
    title: "Burger Ch'ti",
    subtitle: "Spécialité de la maison",
    description: "Steak juteux, maroilles du Nord, oignons frits et sauce maison"
  },
  {
    image: tacosImage,
    title: "Tacos Généreux",
    subtitle: "Garni comme il se doit",
    description: "Tortilla grillée, viande savoureuse, fromage fondu et crudités fraîches"
  },
  {
    image: kapSaloonImage,
    title: "Kap Saloon",
    subtitle: "Notre signature",
    description: "Base de frites, fromage fondu, viande au choix et crudités"
  },
  {
    image: kebabImage,
    title: "Kebab Grillé",
    subtitle: "Tradition méditerranéenne",
    description: "Viande d'agneau marinée, pain pita frais et sauce onctueuse"
  }
];

interface HeroSliderProps {
  onOrderClick: () => void;
}

const HeroSlider = ({ onOrderClick }: HeroSliderProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative w-full h-[600px] overflow-hidden rounded-2xl">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          }`}
        >
          <div className="relative w-full h-full">
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
            
            <div className="absolute inset-0 flex items-center">
              <div className="container mx-auto px-6">
                <div className="max-w-lg text-white space-y-4">
                  <h3 className="text-4xl font-bold">{slide.title}</h3>
                  <p className="text-xl text-golden font-semibold">{slide.subtitle}</p>
                  <p className="text-lg opacity-90 leading-relaxed">{slide.description}</p>
                  <div className="pt-4">
                    <Button 
                      variant="hero" 
                      size="lg" 
                      onClick={onOrderClick}
                      className="shadow-glow"
                    >
                      Commandez maintenant
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition-smooth text-white"
        aria-label="Image précédente"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition-smooth text-white"
        aria-label="Image suivante"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-smooth ${
              index === currentSlide ? 'bg-white' : 'bg-white/50'
            }`}
            aria-label={`Aller à l'image ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;