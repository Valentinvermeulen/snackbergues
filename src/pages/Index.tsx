import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ContactForm } from "@/components/ContactForm";
import HeroSlider from "@/components/HeroSlider";
import CustomerReviews from "@/components/CustomerReviews";
import { GoogleReviews } from "@/components/GoogleReviews";
import { MapSection } from "@/components/MapSection";
import { MobileMenu } from "@/components/MobileMenu";
import { PartnersSection } from "@/components/PartnersSection";
import { Phone, MapPin, Clock, Star, ChefHat, Zap, Heart, Crown, UtensilsCrossed, Beef, Cookie, Sandwich, Package2 } from "lucide-react";
import { FaFacebook, FaInstagram, FaSnapchat } from "react-icons/fa";
import logoSnackBergues from "@/assets/logo-snack-bergues-transparent.png";
import fritesImage from "@/assets/frites-belges-realistic.jpg";
import burgerImage from "@/assets/burger-chti-realistic.jpg";
import tacosImage from "@/assets/tacos-realistic.png";
import kapSaloonImage from "@/assets/kap-saloon-realistic.png";
<<<<<<< HEAD
import kebabImage from "@/assets/kebab-realistic.png";
=======
import kebabImage from "@/assets/kebab-realistic.jpg";
import saladeViandesImage from "@/assets/salade-viandes.jpg";
import miniBurgerImage from "@/assets/mini-burger.jpg";
import tiramisuImage from "@/assets/tiramisu.jpg";
import boissonsImage from "@/assets/boissons.jpg";
>>>>>>> b021841e8567418deb24dfd4ebd24b676fa62a0e

const Index = () => {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ 
      behavior: 'smooth' 
    });
  };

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
        price: "4,50€",
        image: burgerImage
      },
      {
        name: "Montagnard",
        description: "Double steak 45g , raclette , fromage, salade, tomate, oignons, sauce",
        price: "5,50€",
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
        price: "6,50€",
        image: burgerImage
      }
      ,
      {
        name: "Mega Burger",
        description: "steack 180g , Galette de pomme de terre salade, cheddar, salade, tomate, oignons, sauce",
        price: "7,50€",
        image: burgerImage
      }
    ],
    kebabs: [
      {
        name: "Kebab Faluche",
        description: "Viande d'agneau, pain , crudités, sauce au choix",
        price: "5,50€",
        image: kebabImage
      },
      {
        name: "Kebab Galette",
        description: "Viande d'agneau, pain libanais grillé, crudités fraîches, sauce au choix",
        price: "5,50€",
        image: kebabImage
      },
      {
        name: "Kebab Baguette",
        description: "Viande d'agneau, pain baguette, crudités fraîches, sauce au choix",
        price: "5,50€",
        image: kebabImage
      },
      {
        name: "Assiette Kebab",
        description: "Viande grillée, frites belges, salade composée, sauce au choix",
        price: "8,50€",
        image: kebabImage
      }
    ],
    tacos: [
      {
        name: "Tacos S",
        description: "Tortilla grillée, viande au choix, fromage fondu, crudités",
        price: "6,00€",
        image: tacosImage
      },
      {
        name: "Tacos M",
        description: "Tortilla grillée, double viande, fromage, crudités, sauces",
        price: "8,50€",
        image: tacosImage
      },
      {
        name: "Tacos XL",
        description: "Grande tortilla, triple garniture, fromage généreux, crudités fraîches",
        price: "10,00€",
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
        name: "Sandwich Crâbe-surimi",
        description: "Froid, Tartinable de crâbe , Avec ou sans crudités",
        price: "4€"
      },
      {
        name: "Sandwich au Thon",
        description: "Froid, Tartinable de thon , Avec ou sans crudités",
        price: "4€"
      },
      {
        name: "Sandwich Chicken",
        description: "Viande de Poulet, crudités",
        price: "4,50€"
      },
      {
        name: "Sandwich Poulet Curry",
        description: "Poulet, salade, tomate, oignons, Curry",
        price: "4,50€"
      },
      {
        name: "Sandwich viande",
        description: "Viandes au choix, salade, tomate, oignons, Curry",
        price: "5€"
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
        name: "Salade de Viandes",
        description: "Mélange de viandes grillées, salade verte, tomates, concombres",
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
        price: "3,50€",
        image: tiramisuImage
      },
      {
        name: "Boissons",
        description: "Coca, Fanta, Sprite, Eau, Energy drinks et softs",
        price: "à partir de 1,50€",
        image: boissonsImage
      }
    ]
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header Navigation avec fond blanc pour logo */}
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-md border-b border-gray-200 z-50 shadow-xl">
        <nav className="container mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img 
                src={logoSnackBergues} 
                alt="Logo Snack Bergues - un goût unique" 
                className="h-14 sm:h-16 w-auto"
              />
            </div>
            <div className="hidden md:flex items-center lg:space-x-6 md:space-x-4">
              <button onClick={() => scrollToSection('accueil')} className="text-gray-800 hover:text-primary transition-smooth font-medium lg:text-base md:text-sm">Accueil</button>
              <button onClick={() => scrollToSection('menu')} className="text-gray-800 hover:text-primary transition-smooth font-medium lg:text-base md:text-sm">Menu</button>
              <button onClick={() => scrollToSection('tacos-specialite')} className="text-gray-800 hover:text-primary transition-smooth font-medium lg:text-base md:text-sm">Nos Tacos</button>
              <button onClick={() => scrollToSection('frites')} className="text-gray-800 hover:text-primary transition-smooth font-medium lg:text-base md:text-sm">Nos Frites</button>
              <button onClick={() => scrollToSection('partenaires')} className="text-gray-800 hover:text-primary transition-smooth font-medium lg:text-base md:text-sm">Nos Partenaires</button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-800 hover:text-primary transition-smooth font-medium lg:text-base md:text-sm">Contact</button>
              <Button variant="cta" size="sm" className="lg:text-base md:text-xs lg:px-4 md:px-2">
                <Phone className="lg:w-4 lg:h-4 md:w-3 md:h-3 mr-1 lg:mr-2" />
                Appelez : 09 52 91 55 71
              </Button>
            </div>
            <MobileMenu onNavigate={scrollToSection} />
          </div>
        </nav>
      </header>

      {/* Hero Section Réorganisé */}
      <section id="accueil" className="relative pt-20 hero-gradient min-h-screen flex items-center">
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Contenu principal */}
            <div className="lg:col-span-2 text-white space-y-6">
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
                  Frites belges à double cuisson, spécialités généreuses et accueil chaleureux vous attendent.
                </p>
              </div>
              
              {/* CTA principal très visible */}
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
                  <Button variant="cta" size="lg" onClick={() => scrollToSection('menu')}>
                    Découvrir nos spécialités
                  </Button>
                </div>
              </div>

              {/* Slider des spécialités */}
              <div className="relative">
                <HeroSlider onOrderClick={() => scrollToSection('contact')} />
              </div>
            </div>
            
            {/* Sidebar avec avis Google et carte */}
            <div className="space-y-6">
              <GoogleReviews />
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
              notre snack vous accueille dans une ambiance chaleureuse et conviviale. Nous perpétuons la tradition 
              des friteries du Nord avec nos <strong className="text-primary">frites belges à double cuisson</strong>, 
              accompagnées de spécialités généreuses préparées avec soin.
            </p>
          </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
              <Card className="p-6 text-center shadow-card hover:shadow-elegant transition-smooth">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ChefHat className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">Qualité Authentique</h3>
                <p className="text-muted-foreground">Frites belges traditionnelles, viandes sélectionnées et produits frais du terroir</p>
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

      {/* Menu Section */}
      <section id="menu" className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4 bg-gradient-to-r from-primary to-golden bg-clip-text text-transparent">
              Notre Menu
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-golden mx-auto rounded-full mb-6"></div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Des spécialités généreuses préparées avec passion dans la pure tradition Ch'ti
            </p>
          </div>

          <div className="space-y-16">
            {/* Spécialités en vedette */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
              {/* Kap Saloon */}
              <div className="menu-category bg-gradient-to-br from-primary/5 to-golden/5 border-2 border-primary/20">
                <div className="text-center mb-6">
                  <div className="flex items-center justify-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                      <Crown className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-primary">KAP SALOON</h3>
                  </div>
                  <p className="text-lg text-muted-foreground">Notre signature !</p>
                </div>
                <div className="food-card p-6 group">
                  <div className="space-y-4">
                    <div className="overflow-hidden rounded-xl">
                      <img 
                        src={menuData.kapSaloon.image} 
                        alt={menuData.kapSaloon.name}
                        className="w-full h-48 object-cover transition-smooth group-hover:scale-110"
                      />
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-start">
                        <h4 className="text-xl font-bold text-foreground">{menuData.kapSaloon.name}</h4>
                        <span className="text-lg font-bold text-primary">{menuData.kapSaloon.price}</span>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed">{menuData.kapSaloon.description}</p>
                      <div className="flex flex-wrap gap-1">
                        {menuData.kapSaloon.variants.map((variant, i) => (
                          <span key={i} className="bg-primary/10 text-primary px-2 py-1 rounded-full text-xs font-medium">
                            {variant}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tacos Spécialité */}
              <div id="tacos-specialite" className="menu-category bg-gradient-to-br from-golden/5 to-primary/5 border-2 border-golden/20">
                <div className="text-center mb-6">
                  <div className="flex items-center justify-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-golden/20 rounded-full flex items-center justify-center">
                      <UtensilsCrossed className="w-6 h-6 text-golden" />
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-golden">TACOS BERGUES</h3>
                  </div>
                  <p className="text-lg text-muted-foreground">Généreux à souhait !</p>
                </div>
                <div className="food-card p-6 group">
                  <div className="space-y-4">
                    <div className="overflow-hidden rounded-xl">
                      <img 
                        src={menuData.tacosSpecialite.image} 
                        alt={menuData.tacosSpecialite.name}
                        className="w-full h-48 object-cover transition-smooth group-hover:scale-110"
                      />
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-start">
                        <h4 className="text-xl font-bold text-foreground">{menuData.tacosSpecialite.name}</h4>
                        <span className="text-lg font-bold text-golden">{menuData.tacosSpecialite.price}</span>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed">{menuData.tacosSpecialite.description}</p>
                      <div className="flex flex-wrap gap-1">
                        {menuData.tacosSpecialite.variants.map((variant, i) => (
                          <span key={i} className="bg-golden/10 text-golden px-2 py-1 rounded-full text-xs font-medium">
                            {variant}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Menu complet */}
            <div className="space-y-12">
              <div className="text-center mb-16">
                <h3 className="text-3xl font-bold text-foreground mb-4 bg-gradient-to-r from-primary to-golden bg-clip-text text-transparent">
                  Menu Complet
                </h3>
                <div className="w-24 h-1 bg-gradient-to-r from-primary to-golden mx-auto rounded-full mb-4"></div>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Toutes nos spécialités préparées avec passion et des ingrédients de qualité
                </p>
              </div>

            {/* Burgers */}
            <div className="menu-category">
              <div className="flex items-center justify-center gap-3 mb-8">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <ChefHat className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-3xl font-bold text-foreground">Burgers</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {menuData.burgers.map((item, index) => (
                  <div key={index} className="food-card p-6 group">
                    <div className="mb-4 overflow-hidden rounded-xl">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-full h-48 object-cover transition-smooth group-hover:scale-110"
                      />
                    </div>
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold md:text-base lg:text-lg text-foreground">{item.name}</h4>
                      <span className="font-bold md:text-base lg:text-lg text-primary ml-2 md:ml-3 whitespace-nowrap">{item.price}</span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Kebabs */}
            <div className="menu-category">
              <div className="flex items-center justify-center gap-3 mb-8">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Beef className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-3xl font-bold text-foreground">Kebabs</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {menuData.kebabs.map((item, index) => (
                  <div key={index} className="food-card p-6 group">
                    <div className="mb-4 overflow-hidden rounded-xl">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-full h-48 object-cover transition-smooth group-hover:scale-110"
                      />
                    </div>
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold md:text-base lg:text-lg text-foreground">{item.name}</h4>
                      <span className="font-bold md:text-base lg:text-lg text-primary ml-2 md:ml-3 whitespace-nowrap">{item.price}</span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tacos */}
            <div className="menu-category" id="tacos">
              <div className="flex items-center justify-center gap-3 mb-8">
                <div className="w-12 h-12 bg-golden/10 rounded-full flex items-center justify-center">
                  <UtensilsCrossed className="w-7 h-7 text-golden" />
                </div>
                <h3 className="text-3xl font-bold text-foreground">Tacos</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {menuData.tacos.map((item, index) => (
                  <div key={index} className="food-card p-6 group">
                    <div className="mb-4 overflow-hidden rounded-xl">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-full h-48 object-cover transition-smooth group-hover:scale-110"
                      />
                    </div>
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold md:text-base lg:text-lg text-foreground">{item.name}</h4>
                      <span className="font-bold md:text-base lg:text-lg text-primary ml-2 md:ml-3 whitespace-nowrap">{item.price}</span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Sandwichs */}
            <div className="menu-category">
              <div className="flex items-center justify-center gap-3 mb-8">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Sandwich className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-3xl font-bold text-foreground">Sandwichs</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {menuData.sandwichs.map((item, index) => (
                  <div key={index} className="food-card p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold md:text-base lg:text-lg text-foreground">{item.name}</h4>
                      <span className="font-bold md:text-base lg:text-lg text-primary ml-2 md:ml-3 whitespace-nowrap">{item.price}</span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Accompagnements, Extras & Desserts - Grid continue */}
            <div className="menu-category">
              <div className="flex items-center justify-center gap-3 mb-8">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Package2 className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-3xl font-bold text-foreground">Accompagnements, Extras & Desserts</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...menuData.accompagnements, ...menuData.extras].map((item, index) => (
                  <div key={index} className="food-card p-6 group">
                    {('image' in item) && (
                      <div className="mb-4 overflow-hidden rounded-xl">
                        <img 
                          src={(item as any).image} 
                          alt={item.name}
                          className="w-full h-48 object-cover transition-smooth group-hover:scale-110"
                        />
                      </div>
                    )}
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold md:text-base lg:text-lg text-foreground">{item.name}</h4>
                      <span className="font-bold md:text-base lg:text-lg text-primary ml-2 md:ml-3 whitespace-nowrap">{item.price}</span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                  </div>
                ))}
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
            <Button variant="hero" size="xl" onClick={() => scrollToSection('contact')}>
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

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Informations */}
              <div className="space-y-8">
                <Card className="p-8 shadow-elegant">
                  <h3 className="text-2xl font-bold text-foreground mb-6">SNACK BERGUES</h3>
                  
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

              {/* Formulaire */}
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-6">Formulaire de Contact</h3>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground py-12">
        <div className="container mx-auto px-6">
          <div className="text-center space-y-8">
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

            <div className="pt-6 border-t border-border/20">
              <div className="flex items-center justify-center gap-2">
                <i className="fas fa-chef-hat text-primary"></i>
                <p className="text-sm text-muted-foreground">
                  La vraie frite belge vous attend à Bergues ! 
                  <span className="text-primary font-semibold"> Tradition Ch'ti • Double cuisson authentique</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;