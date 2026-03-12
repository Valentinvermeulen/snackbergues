import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import HeroSlider from "@/components/HeroSlider";
import CustomerReviews from "@/components/CustomerReviews";
import { GoogleReviews } from "@/components/GoogleReviews";
import { MapSection } from "@/components/MapSection";
import { MobileMenu } from "@/components/MobileMenu";
import { PartnersSection } from "@/components/PartnersSection";
import { Phone, MapPin, Clock, Star, ChefHat, Zap, Heart, Crown, UtensilsCrossed, Beef, Cookie, Sandwich, Package2, ExternalLink } from "lucide-react";
import { FaFacebook, FaInstagram, FaSnapchat } from "react-icons/fa";
import logoSnackBergues from "@/assets/logo-snack-bergues-transparent.png";
import fritesImage from "@/assets/frites-belges-realistic.jpg";
import burgerImage from "@/assets/burger-chti-realistic.jpg";
import tacosImage from "@/assets/tacos-realistic.png";
import kapSaloonImage from "@/assets/kap-saloon-realistic.png";
import kebabImage from "@/assets/kebab-realistic.png";
import saladeViandesImage from "@/assets/salade-viandes.jpg";
import miniBurgerImage from "@/assets/mini-burger.jpg";
import tiramisuImage from "@/assets/tiramisu.jpg";
import boissonsImage from "@/assets/boissons.png";

const Index = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isOnLightBackground, setIsOnLightBackground] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    const headerOffset = window.innerWidth >= 768 ? 90 : 80; // compense le header fixe
    const rect = target.getBoundingClientRect();
    const offsetTop = rect.top + window.scrollY - headerOffset;

    window.scrollTo({
      top: offsetTop,
      behavior: "smooth",
    });
  };

  // Suivi de la progression de scroll pour la barre verticale
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || window.pageYOffset;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }

      const progress = Math.min(Math.max((scrollTop / docHeight) * 100, 0), 100);
      setScrollProgress(progress);

      // Sur mobile : boutons/menu sombre sur hero, clair sur fond blanc
      setIsOnLightBackground(scrollTop > 120);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Chargement du widget Elfsight (avis Google) une seule fois
  useEffect(() => {
    if (!document.querySelector('script[src="https://elfsightcdn.com/platform.js"]')) {
      const script = document.createElement("script");
      script.src = "https://elfsightcdn.com/platform.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const menuData = {
    burgers: [
      {
        name: "Cheese Burger",
        description: "Double steak 45g, Cheddar, salade, tomate, oignons, sauce",
        price: "4,50€",
        image: burgerImage
      },
      {
        name: "Chicken Burger",
        description: "Poulet panné, Cheddar, salade, tomate, oignons, sauce",
        price: "5,00€",
        image: burgerImage
      },
      {
        name: "Montagnard / Chti Burger",
        description: "2 steaks, raclette ou Maroilles, salade, tomate, oignons, sauce",
        price: "6,50€",
        image: burgerImage
      },
      {
        name: "Rosti Burger",
        description: "Double steack 45g , Galette de pomme de terre salade, cheddar, salade, tomate, oignons, sauce",
        price: "5,50€",
        image: burgerImage
      }
      ,
      {
        name: "Big Burger",
        description: "steack 180g , cheddar, salade, tomate, oignons, sauce",
        price: "7,50€",
        image: burgerImage
      }
      ,
      {
        name: "Mega Burger",
        description: "steack 180g , Galette de pomme de terre salade, cheddar, salade, tomate, oignons, sauce",
        price: "8,50€",
        image: burgerImage
      },
      {
        name: "Le Dunkerquois",
        description: "Poisson frit croustillant, double Cheddar, salade, tomate, oignons, sauce",
        price: "7,90€",
        image: burgerImage
      },
      {
        name: "FSB Burger",
        description: "3 steaks kefta, 2 Cheddar, oignons & tomates caramélisés, sauce",
        price: "8,90€",
        image: burgerImage
      },
      {
        name: "Le Berguois",
        description: "2 grands steaks, fromage de Bergues, salade, tomate, oignons, sauce",
        price: "9,50€",
        image: burgerImage
      }
    ],
    kebabs: [
      {
        name: "Kebab Pain (Faluche, Galette, Baguette)",
        description: "Viande d'agneau, crudités fraîches, sauce au choix. 5,50€ seul ou 8,00€ en menu (boisson + frites)",
        price: "5,50€ / 8,00€ menu",
        image: kebabImage
      },
      {
        name: "Assiette Kebab",
        description: "Viande grillée, frites belges, salade composée, sauce au choix",
        price: "8,50€",
        image: kebabImage
      },
      {
        name: "Barquette Kebab",
        description: "Barquette Kebab avec frites : Petite 4,50€ · Moyenne 7,00€ · Grande 11,00€",
        price: "4,50€ / 7,00€ / 11,00€",
        image: "/kebab.webp"
      },
      {
        name: "Kebab Spécial",
        description: "Pain au choix, Kebab + Steak ou Merguez, 6,50€ seul ou 9,00€ en menu (boisson + frites)",
        price: "6,50€ / 9,00€ menu",
        image: kebabImage
      }
    ],
    tacos: [
      {
        name: "Tacos L",
        description: "Tortilla grillée, 1 viande au choix, frites belges, Gruyère, crudités. Option gratiné au four +2,00€. Extras possibles : fromage de chèvre, fromage de Bergues, Gruyère, Cheddar, raclette, œuf, Maroilles, Vache qui rit.",
        price: "6,50€",
        image: tacosImage
      },
      {
        name: "Tacos XL",
        description: "Tortilla grillée, 2 viandes au choix, frites belges, Gruyère, crudités. Option gratiné au four +2,00€. Extras possibles : fromage de chèvre, fromage de Bergues, Gruyère, Cheddar, raclette, œuf, Maroilles, Vache qui rit.",
        price: "7,50€",
        image: tacosImage
      },
      {
        name: "Tacos XXL",
        description: "Grande tortilla, 3 viandes au choix, frites belges, Gruyère. Option gratiné au four +2,00€. Extras possibles : fromage de chèvre, fromage de Bergues, Gruyère, Cheddar, raclette, œuf, Maroilles, Vache qui rit.",
        price: "10,00€",
        image: tacosImage
      },
      {
        name: "Tacos Géant",
        description: "Très grande tortilla, 4 viandes au choix, frites belges, Gruyère. Option gratiné au four +2,00€. Extras possibles : fromage de chèvre, fromage de Bergues, Gruyère, Cheddar, raclette, œuf, Maroilles, Vache qui rit.",
        price: "12,50€",
        image: tacosImage
      }
    ],
    tacosSpecialite: {
      name: "Notre Tacos Berguois",
      description: "Notre spécialité tacos ! Triple garniture généreuse, fromage raclette fondu, crudités du Nord, sauces fraiches au choix",
      price: "à partir de 8,50€",
      image: tacosImage,
      variants: ["Poulet mariné", "Kebab", "Steak", "Merguez"]
    },
    sandwichs: [
      {
        name: "Sandwich Froid",
        description: "Crâbe-surimi, Thon, CHICKEN, POULET CURRY, avec ou sans crudités",
        price: "4€"
      },
      {
        name: "Sandwich Chaud",
        description: "Viande de Poulet ou viandes au choix(Merguez, kefta, Fricadelle, Steak, Mexicanos), crudités, Curry/Paprika...",
        price: "5,00€"
      }
    ],
    kapSaloon: {
      name: "Kap Saloon",
      description: "Une spécialité ! Base de crudités fraîches, fromage fondu généreux, viande au choix, frites belges dorées",
      price: "à partir de 6,50€",
      image: kapSaloonImage,
      variants: ["Poulet", "Kebab", "Steak haché", "Merguez", "Cordon Bleu", "Nuggets", "Mexcicanos", "Tenders", "Fricadelle"]
    },
    accompagnements: [
      {
        name: "Frites Belges Maison",
        description: "Double cuisson traditionnelle, origine Belgique (déjà incluses dans les menus)",
        price: "3,50€",
        image: fritesImage
      },
      {
        name: "Salade avec 1 viande",
        description: "Viandes grillées, salade verte, crudités",
        price: "5,00€",
        image: saladeViandesImage
      }
    ],
    extras: [
      {
        name: "Mini Burger",
        description: "Format enfant ou en-cas, steak, fromage, pain moelleux",
        price: "3,00€",
        image: miniBurgerImage
      },
      {
        name: "Tiramisus & Bonbons",
        description: "Dessert italien fait maison, café et mascarpone - Bonbons du Nord gratuits pour les enfants",
        price: "3,00€",
        image: tiramisuImage
      },
      {
        name: "Boissons",
        description: "Coca, Fanta, Sprite, Eau, Energy drinks et softs",
        price: "à partir de 1,60€",
        image: boissonsImage
      }
    ],
    petiteFaim: [
      {
        name: "Mini Cheese",
        description: "Petit burger avec steak et cheddar fondant",
        price: "2,90€"
      },
      {
        name: "Egg Cheese",
        description: "Burger avec œuf et cheddar",
        price: "2,90€"
      },
      {
        name: "Kefta Cheese",
        description: "Petit burger kefta avec cheddar",
        price: "2,90€"
      },
      {
        name: "Frites Cheddar",
        description: "Portion de frites nappées de cheddar",
        price: "2,90€"
      },
      {
        name: "4 Nuggets",
        description: "4 nuggets croustillants",
        price: "2,90€"
      },
      {
        name: "2 Tenders",
        description: "2 tenders de poulet croustillants",
        price: "3,00€"
      }
    ]
  };

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0">
      {/* Header Navigation - totalement transparent sur mobile, blanc sur desktop */}
      <header className="fixed top-0 w-full z-50 border-b border-transparent bg-transparent backdrop-blur-md shadow-none md:bg-white/95 md:border-gray-200 md:shadow-xl">
        <nav className="container mx-auto px-4 sm:px-6 py-4 md:py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img 
                src={logoSnackBergues}
                alt="Logo Snack Bergues - un goût unique"
                className="h-12 sm:h-14 w-auto"
              />
            </div>
            <div className="hidden md:flex items-center lg:space-x-6 md:space-x-4">
              <button onClick={() => scrollToSection('accueil')} className="text-gray-800 hover:text-primary transition-smooth font-medium lg:text-base md:text-sm">Accueil</button>
              <a href="/notre-concept" className="text-gray-800 hover:text-primary transition-smooth font-medium lg:text-base md:text-sm">
                Notre concept
              </a>
              <button onClick={() => scrollToSection('menu')} className="text-gray-800 hover:text-primary transition-smooth font-medium lg:text-base md:text-sm">Nos Menus</button>
              <button onClick={() => scrollToSection('partenaires')} className="text-gray-800 hover:text-primary transition-smooth font-medium lg:text-base md:text-sm">Nos Partenaires</button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-800 hover:text-primary transition-smooth font-medium lg:text-base md:text-sm">Contact</button>
              <div className="flex items-center space-x-3">
                <Button variant="cta" size="sm" className="lg:text-base md:text-xs lg:px-4 md:px-2">
                  <Phone className="lg:w-4 lg:h-4 md:w-3 md:h-3 mr-1 lg:mr-2" />
                  Appelez : 09 52 91 55 71
                </Button>
                <div className="flex items-center space-x-2 text-primary">
                  <a
                    href="https://facebook.com/snackbergues"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="hover:text-primary/80 transition-smooth"
                  >
                    <FaFacebook className="w-5 h-5" />
                  </a>
                  <a
                    href="https://instagram.com/snackbergues"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="hover:text-primary/80 transition-smooth"
                  >
                    <FaInstagram className="w-5 h-5" />
                  </a>
                  <a
                    href="https://snapchat.com/add/snackbergues"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Snapchat"
                    className="hover:text-primary/80 transition-smooth"
                  >
                    <FaSnapchat className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
            <MobileMenu onNavigate={scrollToSection} isOnLightBackground={isOnLightBackground} />
          </div>
        </nav>
      </header>

      {/* Barre de progression de scroll (verticale à droite, avec marges adaptées) */}
      <div className="pointer-events-none fixed right-2 z-[60] flex items-center top-24 bottom-24 md:top-28 md:bottom-8">
        <div className="w-1.5 rounded-full bg-black/25 overflow-hidden h-full">
          <div
            className="w-1.5 bg-gradient-to-b from-red-600 via-orange-500 to-golden"
            style={{ height: `${scrollProgress}%` }}
          />
        </div>
      </div>

      {/* Hero Section Réorganisé */}
      <section id="accueil" className="relative pt-28 md:pt-32 pb-16 md:pb-24 min-h-screen flex items-center overflow-hidden">
        {/* Fond avec images qui défilent */}
        <div className="absolute inset-0">
          <HeroSlider
            onOrderClick={() =>
              window.open(
                "https://www.ubereats.com/fr/store/snack-bergues/dDGLLnTWWXiYAHe12gd-Zw",
                "_blank"
              )
            }
          />
        </div>
        {/* Voile sombre pour lisibilité du texte */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Contenu principal */}
            <div className="lg:col-span-2 text-white space-y-8 mt-10 md:mt-20 lg:mt-28">
              {/* Titre + description */}
              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                  SNACK
                  <span className="block text-golden">BERGUES</span>
                </h1>
                <p className="text-lg sm:text-xl lg:text-2xl text-golden font-semibold">
                  "Chez nous, on sert le Nord dans chaque bouchée !"
                </p>
                <p className="text-base sm:text-lg opacity-90 max-w-2xl">
                  Comme dans le film "Bienvenue chez les Ch'tis", découvrez l'authenticité du Nord à Bergues ! 
                  Frites belges, spécialités généreuses et accueil chaleureux vous attendent.
                </p>
              </div>
              
              {/* Puis les boutons d'action */}
              <div className="space-y-4">
                <Button 
                  variant="hero" 
                  size="xl" 
                  className="w-full sm:w-auto text-xl py-6 px-8 animate-pulse"
                  onClick={() => window.open('tel:+33952915571', '_self')}
                >
                  <Phone className="w-6 h-6 mr-3" />
                  Appelez : 09 52 91 55 71
                </Button>
                
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    variant="cta"
                    size="lg"
                    className="w-full sm:w-auto"
                    onClick={() =>
                      window.open("/MENUSNACKBERGUES.pdf", "_blank")
                    }
                  >
                    Voir le menu complet en PDF
                  </Button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-20">
                  {/* Nos spécialités */}
                  <button
                    onClick={() => scrollToSection('specialites')}
                    className="group relative w-full h-[165px] rounded-2xl overflow-hidden border border-white/15 bg-white/5 text-left shadow-card hover:shadow-elegant transition-smooth flex flex-col"
                  >
                    <div className="relative h-16 w-full">
                      <img 
                        src={kapSaloonImage} 
                        alt="Nos spécialités"
                        className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent transition-smooth group-hover:scale-110" />
                    </div>
                    <div className="px-3 py-2 flex-1 flex flex-col justify-center">
                      <p className="text-xs text-white/60">Découvrir</p>
                      <p className="text-sm font-semibold text-white">Nos spécialités</p>
                    </div>
                  </button>

                  {/* Burgers */}
                  <button
                    onClick={() => scrollToSection('burgers')}
                    className="group relative w-full h-[165px] rounded-2xl overflow-hidden border border-white/15 bg-white/5 text-left shadow-card hover:shadow-elegant transition-smooth flex flex-col"
                  >
                    <div className="relative h-16 w-full">
                      <img
                        src={burgerImage}
                        alt="Nos burgers"
                        className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent transition-smooth group-hover:scale-110" />
                    </div>
                    <div className="px-3 py-2 flex-1 flex flex-col justify-center">
                      <p className="text-xs text-white/60">Gourmands</p>
                      <p className="text-sm font-semibold text-white">Nos burgers</p>
                    </div>
                  </button>

                  {/* Kebabs */}
                  <button
                    onClick={() => scrollToSection('kebabs')}
                    className="group relative w-full h-[165px] rounded-2xl overflow-hidden border border-white/15 bg-white/5 text-left shadow-card hover:shadow-elegant transition-smooth flex flex-col"
                  >
                    <div className="relative h-16 w-full">
                      <img
                        src={kebabImage}
                        alt="Nos kebabs"
                        className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent transition-smooth group-hover:scale-110" />
                    </div>
                    <div className="px-3 py-2 flex-1 flex flex-col justify-center">
                      <p className="text-xs text-white/60">Grillés</p>
                      <p className="text-sm font-semibold text-white">Nos kebabs</p>
                    </div>
                  </button>

                  {/* Tacos & Menu enfant */}
                  <div className="space-y-3">
                    <button
                      onClick={() => scrollToSection('tacos')}
                      className="group relative w-full rounded-2xl overflow-hidden border border-white/15 bg-white/5 text-left shadow-card hover:shadow-elegant transition-smooth flex flex-col"
                    >
                      <div className="relative h-16 w-full">
                      <img
                        src={tacosImage}
                        alt="Nos tacos"
                        className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent transition-smooth group-hover:scale-110" />
                      </div>
                      <div className="px-3 py-2 flex-1 flex flex-col justify-center">
                        <p className="text-xs text-white/60">Généreux</p>
                        <p className="text-sm font-semibold text-white">Nos tacos</p>
                      </div>
                    </button>

                    <button
                      onClick={() => scrollToSection('menu-enfant')}
                      className="group relative w-full rounded-2xl overflow-hidden border border-white/15 bg-white/5 text-left shadow-card hover:shadow-elegant transition-smooth flex flex-col"
                    >
                      <div className="relative h-16 w-full">
                        <img
                          src="/Menuenfant.png"
                          alt="Menu enfant"
                          className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent transition-smooth group-hover:scale-110" />
                      </div>
                      <div className="px-3 py-2 flex-1 flex flex-col justify-center">
                        <p className="text-xs text-white/60">Pour les petits</p>
                        <p className="text-sm font-semibold text-white">Menu enfant</p>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Sidebar avec avis Google et carte */}
            <div className="space-y-6 mt-16 lg:mt-28">
              <div id="avis">
                <GoogleReviews />
              </div>
              <MapSection />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 section-gradient">
        <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-foreground bg-gradient-to-r from-primary to-golden bg-clip-text text-transparent">
              L'esprit Ch'ti dans l'assiette
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-golden mx-auto rounded-full"></div>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              Au cœur de Bergues, ville emblématique du Nord rendue célèbre par le film "Bienvenue chez les Ch'tis", 
              notre FRITERIE SNACK BERGUES vous accueille dans une ambiance chaleureuse et conviviale. Un endroit où la&nbsp;parfaite frite belge, croustillante et dorée&nbsp;rencontre un snacking de qualité, des&nbsp;tacos gourmands&nbsp;aux&nbsp;kebabs généreux.
            </p>
          </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
              <Card className="p-6 text-center shadow-card hover:shadow-elegant transition-smooth">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ChefHat className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">Qualité Authentique</h3>
                <p className="text-muted-foreground">Frites belges, viandes sélectionnées de qualité et fromage du terroir</p>
              </Card>
              
              <Card className="p-6 text-center shadow-card hover:shadow-elegant transition-smooth">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">Service Rapide</h3>
                <p className="text-muted-foreground">Commandes préparées rapidement sans compromis sur la qualité</p>
              </Card>
              
              <Card className="p-6 text-center shadow-card hover:shadow-elegant transition-smooth">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">Cœur de Bergues</h3>
                <p className="text-muted-foreground">Au cœur de la ville Ch'ti, à deux pas du centre historique</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Bannière Menu Enfant */}
      <section className="py-12 md:py-16 bg-gradient-to-r from-red-700 via-orange-600 to-golden relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,_white,transparent_60%)] pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4 text-white">
              <p className="inline-flex items-center rounded-full bg-black/30 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
                Nouveau · Menu Enfant
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
                Un menu rien que pour les petits
              </h2>
              <p className="text-sm sm:text-base text-white/90 max-w-xl">
                Au choix : Mini burger, 4 nuggets ou Kebab, avec petite frite croustillante, Capri-Sun 
                et surprise incluse. Le tout à seulement <span className="font-bold text-golden">5,50€</span>.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button
                  variant="hero"
                  size="lg"
                  className="text-base sm:text-lg py-4 px-6"
                  onClick={() => scrollToSection("menu-enfant")}
                >
                  Voir le menu enfant
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white/60 text-white hover:bg-white/10"
                  onClick={() =>
                    window.open(
                      "https://www.ubereats.com/fr/store/snack-bergues/dDGLLnTWWXiYAHe12gd-Zw",
                      "_blank"
                    )
                  }
                >
                  Commander sur Uber Eats
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-black/20 rounded-3xl blur-2xl" />
              <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-black/20">
                <img
                  src="/Menuenfant.png"
                  alt="Enfant heureux avec menu Snack Bergues"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                  <div className="bg-black/60 rounded-full px-3 py-1 text-xs sm:text-sm text-white">
                    Burger / Nuggets / Kebab + frite + Capri-Sun
                  </div>
                  <div className="bg-golden text-black font-bold rounded-full px-3 py-1 text-xs sm:text-sm">
                    5,50€
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4 bg-gradient-to-r from-primary to-golden bg-clip-text text-transparent">
              Notre Menu
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-golden mx-auto rounded-full mb-6"></div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Des spécialités généreuses préparées avec passion
            </p>
            <div className="mt-6 flex justify-center">
              <Button
                asChild
                variant="outline"
                size="lg"
                className="gap-2"
              >
                <a href="/MENUSNACKBERGUES.pdf" target="_blank" rel="noopener noreferrer">
                  Voir le menu complet en PDF
                  <ExternalLink className="w-4 h-4" />
                </a>
              </Button>
            </div>
          </div>

          <div className="space-y-16">
            {/* Bannière Nos Spécialités */}
            <div
              className="menu-category relative bg-gradient-to-r from-red-700 via-orange-600 to-golden text-white rounded-3xl shadow-elegant overflow-hidden"
              id="specialites"
            >
              {/* Image de fond pour la bannière */}
              <img
                src={burgerImage}
                alt="Spécialités SNACK BERGUES"
                className="absolute inset-0 w-full h-full object-cover opacity-25"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/20" />

              <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                <div className="lg:col-span-2 p-6 sm:p-8 space-y-4">
                  <h3 className="text-3xl sm:text-4xl font-extrabold">
                    Nos Spécialités
                  </h3>
                  <p className="text-sm sm:text-base text-white/90 max-w-xl">
                    Des recettes signature qui représentent le mieux l'esprit de la FRITERIE SNACK BERGUES :
                    burgers gourmands, fromages du Nord et tacos ultra généreux.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 max-w-3xl">
                    <button
                      onClick={() => scrollToSection('burgers')}
                      className="group relative w-full rounded-xl overflow-hidden bg-black/20 border border-white/25 text-left shadow-card hover:shadow-elegant transition-smooth"
                    >
                      <div className="relative h-16">
                        <img
                          src={burgerImage}
                          alt="Le Berguois"
                          className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-smooth group-hover:scale-110" />
                      </div>
                      <div className="px-3 py-1.5">
                        <p className="text-[11px] text-white/70 leading-tight">Burger signature</p>
                        <p className="text-xs sm:text-sm font-semibold text-white">Le Berguois</p>
                      </div>
                    </button>

                    <button
                      onClick={() => scrollToSection('burgers')}
                      className="group relative w-full rounded-xl overflow-hidden bg-black/20 border border-white/25 text-left shadow-card hover:shadow-elegant transition-smooth"
                    >
                      <div className="relative h-16">
                        <img
                          src={burgerImage}
                          alt="FSB Burger"
                          className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-smooth group-hover:scale-110" />
                      </div>
                      <div className="px-3 py-1.5">
                        <p className="text-[11px] text-white/70 leading-tight">Burger triple kefta</p>
                        <p className="text-xs sm:text-sm font-semibold text-white">FSB Burger</p>
                      </div>
                    </button>

                    <button
                      onClick={() => scrollToSection('tacos')}
                      className="group relative w-full rounded-xl overflow-hidden bg-black/20 border border-white/25 text-left shadow-card hover:shadow-elegant transition-smooth"
                    >
                      <div className="relative h-16">
                        <img
                          src={tacosImage}
                          alt="Nos tacos"
                          className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-smooth group-hover:scale-110" />
                      </div>
                      <div className="px-3 py-1.5">
                        <p className="text-[11px] text-white/70 leading-tight">Nos tacos généreux</p>
                        <p className="text-xs sm:text-sm font-semibold text-white">Nos Tacos</p>
                      </div>
                    </button>
                  </div>
                  <div className="pt-4">
                    <Button
                      variant="outline"
                      size="lg"
                      className="border-white/70 text-white hover:bg-white/10"
                      onClick={() => scrollToSection('menu-complet')}
                    >
                      Voir le menu complet
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Menu complet */}
            <div className="space-y-12" id="menu-complet">
              <div className="text-center mb-16">
                <h3 className="text-3xl font-bold text-foreground mb-4 bg-gradient-to-r from-primary to-golden bg-clip-text text-transparent">
                  Menu Complet
                </h3>
                <div className="w-24 h-1 bg-gradient-to-r from-primary to-golden mx-auto rounded-full mb-4"></div>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Un aperçu de nos grandes familles de spécialités, préparées chaque jour avec des produits frais.
                </p>
              </div>

              {/* Burgers */}
              <div className="menu-category" id="burgers">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                  <div className="overflow-hidden rounded-2xl shadow-card">
                    <img
                      src={burgerImage}
                      alt="Burgers maison SNACK BERGUES"
                      className="w-full h-56 object-cover"
                    />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-3xl font-bold text-foreground">Burgers maison</h3>
                    <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                      Pain brioché toasté, steaks grillés à la plancha, fromages fondants (cheddar, raclette,
                      maroilles, fromage de Bergues...) et garnitures généreuses. Chaque burger est monté à la
                      commande pour garder tout son moelleux et son croustillant.
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Cuisson minute sur plaque chaude</li>
                      <li>• Fromages du Nord mis à l’honneur</li>
                      <li>• Recettes classiques et créations spéciales comme le Berguois ou le FSB Burger</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Kebabs */}
              <div className="menu-category" id="kebabs">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                  <div className="order-2 md:order-1 space-y-3">
                    <h3 className="text-3xl font-bold text-foreground">Kebabs</h3>
                    <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                      Viande grillée et tranchée finement, servie dans le pain de ton choix (faluche, baguette
                      ou galette) ou en assiette, avec nos frites belges maison et des crudités fraîches.
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Viande dorée et croustillante à l’extérieur, fondante à l’intérieur</li>
                      <li>• Pain garni généreusement, sauces au choix</li>
                      <li>• Versions assiette ou barquette pour les grosses faims</li>
                    </ul>
                  </div>
                  <div className="order-1 md:order-2 overflow-hidden rounded-2xl shadow-card">
                    <img
                      src={kebabImage}
                      alt="Kebabs SNACK BERGUES"
                      className="w-full h-56 object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Tacos */}
              <div className="menu-category" id="tacos">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                  <div className="overflow-hidden rounded-2xl shadow-card">
                    <img
                      src={tacosImage}
                      alt="Tacos SNACK BERGUES"
                      className="w-full h-56 object-cover"
                    />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-3xl font-bold text-foreground">Tacos généreux</h3>
                    <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                      Tortilla grillée, viandes au choix, frites belges et Gruyère fondant à l’intérieur.
                      Possibilité de plusieurs viandes, option gratiné au four et nombreux extras fromagers.
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Tacos L, XL, XXL et Géant selon l’appétit</li>
                      <li>• Frites belges intégrées et Gruyère fondu</li>
                      <li>• Option gratiné au four et extras (chèvre, Bergues, raclette, maroilles, etc.)</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Nos frites belges */}
              <div className="menu-category" id="nos-frites">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                  <div className="overflow-hidden rounded-2xl shadow-card">
                    <img
                      src={fritesImage}
                      alt="Frites belges SNACK BERGUES"
                      className="w-full h-56 object-cover"
                    />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-3xl font-bold text-foreground">Nos frites belges</h3>
                    <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                      Nos frites belges sont préparées à la commande, bien dorées à l&apos;extérieur et fondantes à l&apos;intérieur.
                      Servies sur place ou à emporter, avec vinaigre possible, le client peut même choisir sa cuisson.
                    </p>
                  </div>
                </div>
              </div>

              {/* Menu Enfant */}
              <div className="menu-category" id="menu-enfant">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                  <div className="order-2 md:order-1 space-y-3">
                    <h3 className="text-3xl font-bold text-foreground">Menu Enfant</h3>
                    <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                      Un menu pensé pour les plus petits : portions adaptées, recettes simples et ludiques,
                      boisson et petite surprise pour faire plaisir aux enfants.
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Au choix : mini burger, 4 nuggets ou kebab</li>
                      <li>• Petite frite croustillante et boisson Capri-Sun</li>
                      <li>• Cadeau surprise pour terminer sur une note fun</li>
                    </ul>
                  </div>
                  <div className="order-1 md:order-2 overflow-hidden rounded-2xl shadow-card">
                    <img
                      src="/menu-enfant.jpg"
                      alt="Menu enfant SNACK BERGUES"
                      className="w-full h-56 object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Frites Highlight Section */}
      <section id="frites" className="py-20 hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/70" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold">Nos Frites Belges</h2>
            <h3 className="text-2xl font-semibold text-golden">La Double Cuisson Authentique</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="space-y-6 text-left">
                <p className="text-lg leading-relaxed">
                  Nos frites sont préparées selon la tradition belge ancestrale : 
                  <strong> double cuisson</strong> pour obtenir cette texture parfaite, 
                  croustillante à l'extérieur et fondante à l'intérieur.
                </p>
                <ul className="space-y-3 text-lg">
                  <li className="flex items-center">
                    <Star className="w-5 h-5 text-golden mr-3" />
                    Pommes de terre origine Belgique
                  </li>
                  <li className="flex items-center">
                    <Star className="w-5 h-5 text-golden mr-3" />
                    Technique de double cuisson traditionnelle
                  </li>
                  <li className="flex items-center">
                    <Star className="w-5 h-5 text-golden mr-3" />
                    Spécialité de la maison depuis l'ouverture
                  </li>
                  <li className="flex items-center">
                    <Star className="w-5 h-5 text-golden mr-3" />
                    Déjà appréciées par nos premiers clients
                  </li>
                </ul>
                <div className="text-lg">
                  <p className="font-semibold text-golden mb-1">Sauces au choix :</p>
                  <p className="text-white/90">
                    Mayo, Pitta, Barbecue, Algérienne, Ketchup, Andalouse, Biggy Burger, Samouraï,
                    Hannibal, Cocktail, Poivre, Curry, Marocaine, Américaine, Brésil, Harissa,
                    Fromagère, Cheddar
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -inset-4 bg-golden/20 rounded-full blur-3xl" />
                <img 
                  src={fritesImage} 
                  alt="Frites belges SNACK BERGUES" 
                  className="relative w-full rounded-2xl shadow-2xl"
                />
              </div>
            </div>
            <Button
              variant="hero"
              size="xl"
              onClick={() =>
                window.open(
                  "https://www.ubereats.com/fr/store/snack-bergues/dDGLLnTWWXiYAHe12gd-Zw",
                  "_blank"
                )
              }
            >
              Commander nos frites
            </Button>
          </div>
        </div>
      </section>

      {/* Partenaires */}
      <PartnersSection />

      {/* Contact Section */}
      <section id="contact" className="py-20 section-gradient">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Contact & Commandes</h2>
              <p className="text-xl text-muted-foreground">Venez nous rendre visite ou commandez par téléphone</p>
            </div>

            <div className="max-w-3xl mx-auto">
              <Card className="p-8 shadow-elegant">
                <h3 className="text-2xl font-bold text-foreground mb-6 text-center">SNACK BERGUES</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <MapPin className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-foreground">Adresse</p>
                      <p className="text-muted-foreground">13 Rue Anglaise</p>
                      <p className="text-muted-foreground">59380 Bergues</p>
                      <a 
                        href="https://maps.google.com/?q=13+Rue+Anglaise,+59380+Bergues" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        Voir sur Google Maps →
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <Phone className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-foreground">Téléphone</p>
                      <a href="tel:+33952915571" className="text-xl font-bold text-primary hover:underline">
                        09 52 91 55 71
                      </a>
                      <p className="text-muted-foreground text-sm">Commandes par téléphone</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <Clock className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-foreground">Horaires d'ouverture</p>
                      <div className="text-muted-foreground space-y-1">
                        <p>Lundi à samedi : 11h - 14h et 18h - 22h</p>
                        <p>Dimanche : 18h - 22h uniquement</p>
                        <p className="text-sm text-primary">Fermé dimanche midi</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 space-y-4">
                  <Button variant="cta" size="lg" className="w-full">
                    <Phone className="w-5 h-5 mr-2 hidden sm:inline" />
                    <span className="hidden sm:inline">Appeler : </span>09 52 91 55 71
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-start gap-10 md:gap-12">
            {/* Bloc avis Google (Elfsight) en pied de page */}
            <div className="w-full md:w-64 text-left">
              <div className="text-left">
                <div
                  className="elfsight-app-c6b335e3-fa51-499e-9d03-e3522a7dc063"
                  data-elfsight-app-lazy
                />
              </div>
            </div>

            {/* Contenu principal + réseaux + texte bas */}
            <div className="flex-1 space-y-8 text-center">
              <div>
                <h3 className="text-2xl font-bold text-primary mb-2">SNACK BERGUES</h3>
                <p className="text-lg text-golden font-medium mb-2">
                  Frites belges maison à Bergues — le goût du Nord dans chaque bouchée
                </p>
                <p className="text-muted-foreground">
                  Restauration rapide de qualité • Spécialités Ch'ti authentiques
                </p>
              </div>

              {/* Réseaux sociaux */}
              <div className="flex justify-center space-x-6">
                <a 
                  href="https://facebook.com/snackbergues" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 rounded-full flex items-center justify-center transition-smooth group shadow-lg hover:shadow-xl"
                  aria-label="Facebook"
                >
                  <FaFacebook className="w-7 h-7 text-white group-hover:scale-110 transition-smooth" />
                </a>
                <a 
                  href="https://instagram.com/snackbergues" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-14 h-14 bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500 hover:from-pink-600 hover:via-red-600 hover:to-yellow-600 rounded-full flex items-center justify-center transition-smooth group shadow-lg hover:shadow-xl"
                  aria-label="Instagram"
                >
                  <FaInstagram className="w-7 h-7 text-white group-hover:scale-110 transition-smooth" />
                </a>
                <a 
                  href="https://snapchat.com/add/snackbergues" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 rounded-full flex items-center justify-center transition-smooth group shadow-lg hover:shadow-xl"
                  aria-label="Snapchat"
                >
                  <FaSnapchat className="w-7 h-7 text-white group-hover:scale-110 transition-smooth" />
                </a>
              </div>
              
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row justify-center items-center space-y-2 sm:space-y-0 sm:space-x-8 text-sm">
                  <p>© SNACK BERGUES 2025. Tous droits réservés.</p>
                  <p>13 Rue Anglaise, 59380 Bergues</p>
                  <a 
                    href="tel:+33952915571" 
                    className="text-primary font-semibold hover:underline transition-smooth flex items-center gap-2"
                  >
                    <i className="fas fa-phone"></i>
                    09 52 91 55 71
                  </a>
                </div>
              </div>

              
            </div>
          </div>
          <div className="pt-6 mt-6 border-t border-border/20">
            <div className="flex items-center justify-center gap-2 text-center">
              <i className="fas fa-chef-hat text-primary"></i>
              <p className="text-sm text-muted-foreground">
                La Friterie Snack Bergues vous attend à Bergues !
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Barre d'action mobile fixe en bas */}
      <div className="fixed inset-x-0 bottom-0 z-40 md:hidden">
        <div className="mx-auto max-w-screen-sm px-3 pb-3">
          <div className="flex items-center gap-2 rounded-2xl bg-black/85 backdrop-blur-md border border-white/15 shadow-elegant p-2">
            <Button
              variant="hero"
              size="sm"
              className="flex-1 text-xs py-3 flex items-center justify-center gap-1.5"
              onClick={() => window.open('tel:+33952915571', '_self')}
            >
              <Phone className="w-4 h-4" />
              <span>Appeler</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="flex-1 text-xs border-white/70 text-white hover:bg-white/10 flex items-center justify-center gap-1.5"
              onClick={() =>
                window.open(
                  'https://www.trustindex.io/reviews/snack-bergues.vercel.app',
                  '_blank'
                )
              }
            >
              <Star className="w-4 h-4 text-white" />
              <span>Nos avis</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="flex-1 text-xs border-white/70 text-white hover:bg-white/10 flex items-center justify-center gap-1.5"
              onClick={() =>
                window.open(
                  'https://maps.google.com/?q=13+Rue+Anglaise,+59380+Bergues',
                  '_blank'
                )
              }
            >
              <MapPin className="w-4 h-4" />
              <span>Itinéraire</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;