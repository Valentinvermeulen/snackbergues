import { useState, useEffect } from "react";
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
    <div className="relative w-full h-full overflow-hidden">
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
              className="w-full h-full object-cover blur-[1px] md:blur-sm scale-105"
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>
        </div>
      ))}

      {/* plus de flèches ni d'indicateurs : le slider sert uniquement de fond animé */}
    </div>
  );
};

export default HeroSlider;