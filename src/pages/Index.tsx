import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ContactForm } from "@/components/ContactForm";
import HeroSlider from "@/components/HeroSlider";
import CustomerReviews from "@/components/CustomerReviews";
import { Phone, MapPin, Clock, Star, Facebook, Instagram, MessageCircle, ChefHat, Zap, Heart } from "lucide-react";
import fritesImage from "@/assets/frites-belges-realistic.jpg";
import burgerImage from "@/assets/burger-chti-realistic.jpg";
import tacosImage from "@/assets/tacos-realistic.jpg";
import kapSaloonImage from "@/assets/kap-saloon-realistic.jpg";
import kebabImage from "@/assets/kebab-realistic.jpg";

const Index = () => {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ 
      behavior: 'smooth' 
    });
  };

  const menuData = {
    burgers: [
      {
        name: "Burger Classique",
        description: "Steak haché, cheddar, salade, tomate, oignons, sauce maison",
        price: "5,50€",
        image: burgerImage
      },
      {
        name: "Burger Ch'ti",
        description: "Steak haché, maroilles du Nord, oignons frits dorés, sauce spéciale",
        price: "6,50€",
        image: burgerImage
      },
      {
        name: "Double Burger",
        description: "Double steak haché, double fromage, salade, tomate, sauce burger",
        price: "7,50€",
        image: burgerImage
      },
      {
        name: "Chicken Burger",
        description: "Filet de poulet pané croustillant, salade, tomate, sauce blanche",
        price: "6,00€",
        image: burgerImage
      }
    ],
    kebabs: [
      {
        name: "Kebab Classique",
        description: "Viande d'agneau marinée, pain pita, crudités, sauce blanche ou harissa",
        price: "6,00€",
        image: kebabImage
      },
      {
        name: "Kebab Bergues",
        description: "Viande d'agneau, pain pita grillé, crudités fraîches, sauce maison",
        price: "6,50€",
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
        name: "Tacos Simple",
        description: "Tortilla grillée, viande au choix, fromage fondu, crudités",
        price: "6,00€",
        image: tacosImage
      },
      {
        name: "Tacos Maison",
        description: "Tortilla grillée, double viande, fromage, crudités, sauces maison",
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
    sandwichs: [
      {
        name: "Sandwich Jambon-Beurre",
        description: "Pain de campagne frais, jambon blanc de qualité, beurre doux des Flandres",
        price: "4,50€"
      },
      {
        name: "Sandwich Poulet",
        description: "Pain baguette, escalope de poulet grillée, salade, tomate, mayonnaise",
        price: "5,50€"
      },
      {
        name: "Croque-Monsieur",
        description: "Pain de mie, jambon, fromage gratiné, servi chaud",
        price: "5,00€"
      }
    ],
    kapSaloon: {
      name: "Kap Saloon",
      description: "Notre spécialité ! Base de frites belges dorées, fromage fondu généreux, viande au choix, crudités fraîches",
      price: "à partir de 6,50€",
      image: kapSaloonImage,
      variants: ["Poulet", "Kebab", "Steak haché", "Merguez"]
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
        price: "5,00€"
      }
    ],
    extras: [
      {
        name: "Mini Burger",
        description: "Format enfant ou en-cas, steak, fromage, pain moelleux",
        price: "3,00€"
      },
      {
        name: "Bonbons",
        description: "Sélection de bonbons du Nord pour les enfants",
        price: "Gratuit pour les enfants"
      },
      {
        name: "Tiramisus",
        description: "Dessert italien fait maison, café et mascarpone",
        price: "3,50€"
      },
      {
        name: "Boissons",
        description: "Coca, Fanta, Sprite, Eau, Energy drinks et softs",
        price: "à partir de 1,50€"
      }
    ]
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header Navigation avec nouveau gradient */}
      <header className="fixed top-0 w-full header-gradient backdrop-blur-md border-b border-border z-50 shadow-card">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <h1 className="text-2xl font-bold text-white">SNACK BERGUES</h1>
              <span className="text-white/70">•</span>
              <span className="text-sm text-white/80 font-medium">Chez nous, on sert le Nord dans chaque bouchée !</span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <button onClick={() => scrollToSection('accueil')} className="text-white hover:text-golden transition-smooth">Accueil</button>
              <button onClick={() => scrollToSection('menu')} className="text-white hover:text-golden transition-smooth">Menu</button>
              <button onClick={() => scrollToSection('frites')} className="text-white hover:text-golden transition-smooth">Nos Frites</button>
              <button onClick={() => scrollToSection('contact')} className="text-white hover:text-golden transition-smooth">Contact</button>
              <Button variant="cta" size="sm">
                <Phone className="w-4 h-4 mr-2" />
                07 67 90 17 41
              </Button>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section avec Slider */}
      <section id="accueil" className="relative pt-20 hero-gradient min-h-screen flex items-center">
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                  SNACK
                  <span className="block text-golden">BERGUES</span>
                </h1>
                <p className="text-xl md:text-2xl text-golden font-semibold">
                  "Chez nous, on sert le Nord dans chaque bouchée !"
                </p>
                <p className="text-lg opacity-90 max-w-lg">
                  Comme dans le film "Bienvenue chez les Ch'tis", découvrez l'authenticité du Nord à Bergues ! 
                  Frites belges à double cuisson, spécialités généreuses et accueil chaleureux vous attendent.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="hero" size="xl" onClick={() => scrollToSection('menu')}>
                  Découvrir nos spécialités
                </Button>
                <Button variant="outline" size="xl" className="border-white text-white hover:bg-white hover:text-primary">
                  <MapPin className="w-5 h-5 mr-2" />
                  13 Rue Anglaise, Bergues
                </Button>
              </div>
              
              <div className="flex items-center space-x-6 pt-4">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-golden text-golden" />
                  ))}
                </div>
                <span className="text-white/90 font-medium">4.8/5 • Plus de 47 avis clients</span>
              </div>
            </div>
            
            <div className="relative">
              <HeroSlider onOrderClick={() => scrollToSection('contact')} />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 section-gradient">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl font-bold text-foreground">L'esprit Ch'ti dans l'assiette</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Au cœur de Bergues, ville emblématique du Nord rendue célèbre par le film "Bienvenue chez les Ch'tis", 
              notre snack vous accueille dans une ambiance chaleureuse et conviviale. Nous perpétuons la tradition 
              des friteries du Nord avec nos <strong>frites belges à double cuisson</strong>, 
              accompagnées de spécialités généreuses préparées avec soin.
            </p>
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
            <h2 className="text-4xl font-bold text-foreground mb-4">Notre Menu</h2>
            <p className="text-xl text-muted-foreground">Des spécialités généreuses préparées avec passion</p>
          </div>

          <div className="space-y-16">
            {/* Kap Saloon - Spécialité en vedette */}
            <div className="menu-category bg-gradient-to-br from-primary/5 to-golden/5 border-2 border-primary/20">
              <div className="text-center mb-8">
                <h3 className="text-4xl font-bold text-primary mb-4">🌟 KAP SALOON - Notre Signature 🌟</h3>
                <p className="text-xl text-muted-foreground">La spécialité qui fait notre réputation !</p>
              </div>
              <div className="max-w-4xl mx-auto">
                <div className="food-card p-8 group">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    <div className="space-y-6">
                      <h4 className="text-3xl font-bold text-foreground">{menuData.kapSaloon.name}</h4>
                      <p className="text-xl font-bold text-primary">{menuData.kapSaloon.price}</p>
                      <p className="text-lg text-muted-foreground leading-relaxed">{menuData.kapSaloon.description}</p>
                      <div className="space-y-3">
                        <p className="font-semibold text-foreground">Choix de viandes :</p>
                        <div className="flex flex-wrap gap-2">
                          {menuData.kapSaloon.variants.map((variant, i) => (
                            <span key={i} className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                              {variant}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="overflow-hidden rounded-xl">
                      <img 
                        src={menuData.kapSaloon.image} 
                        alt={menuData.kapSaloon.name}
                        className="w-full h-64 object-cover transition-smooth group-hover:scale-110"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Burgers */}
            <div className="menu-category">
              <h3 className="text-3xl font-bold text-foreground mb-8 text-center">🍔 Burgers</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                      <h4 className="font-bold text-xl text-foreground">{item.name}</h4>
                      <span className="font-bold text-xl text-primary ml-4">{item.price}</span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Kebabs */}
            <div className="menu-category">
              <h3 className="text-3xl font-bold text-foreground mb-8 text-center">🥙 Kebabs</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                      <h4 className="font-bold text-lg text-foreground">{item.name}</h4>
                      <span className="font-bold text-lg text-primary ml-4">{item.price}</span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tacos */}
            <div className="menu-category">
              <h3 className="text-3xl font-bold text-foreground mb-8 text-center">🌮 Tacos</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                      <h4 className="font-bold text-lg text-foreground">{item.name}</h4>
                      <span className="font-bold text-lg text-primary ml-4">{item.price}</span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Sandwichs */}
            <div className="menu-category">
              <h3 className="text-3xl font-bold text-foreground mb-8 text-center">🥪 Sandwichs</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {menuData.sandwichs.map((item, index) => (
                  <div key={index} className="food-card p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-lg text-foreground">{item.name}</h4>
                      <span className="font-bold text-lg text-primary ml-4">{item.price}</span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Accompagnements */}
            <div className="menu-category">
              <h3 className="text-3xl font-bold text-foreground mb-8 text-center">Accompagnements</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {menuData.accompagnements.map((item, index) => (
                  <div key={index} className="food-card p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-lg text-foreground">{item.name}</h4>
                      <span className="font-bold text-lg text-primary ml-4">{item.price}</span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Extras & Desserts */}
            <div className="menu-category">
              <h3 className="text-3xl font-bold text-foreground mb-8 text-center">Extras & Desserts</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {menuData.extras.map((item, index) => (
                  <div key={index} className="food-card p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-lg text-foreground">{item.name}</h4>
                      <span className="font-bold text-lg text-primary ml-4">{item.price}</span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Avis Clients */}
      <CustomerReviews />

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
                        <a href="tel:+33767901741" className="text-xl font-bold text-primary hover:underline">
                          07 67 90 17 41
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
                      <Phone className="w-5 h-5 mr-2" />
                      Appeler : 07 67 90 17 41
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
            <div className="flex justify-center items-center space-x-6">
              <a 
                href="https://facebook.com/snackbergues" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 bg-primary/10 hover:bg-primary/20 rounded-full flex items-center justify-center transition-smooth group"
                aria-label="Facebook"
              >
                <Facebook className="w-6 h-6 text-primary group-hover:scale-110 transition-smooth" />
              </a>
              <a 
                href="https://instagram.com/snackbergues" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 bg-primary/10 hover:bg-primary/20 rounded-full flex items-center justify-center transition-smooth group"
                aria-label="Instagram"
              >
                <Instagram className="w-6 h-6 text-primary group-hover:scale-110 transition-smooth" />
              </a>
              <a 
                href="https://snapchat.com/add/snackbergues" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 bg-primary/10 hover:bg-primary/20 rounded-full flex items-center justify-center transition-smooth group"
                aria-label="Snapchat"
              >
                <MessageCircle className="w-6 h-6 text-primary group-hover:scale-110 transition-smooth" />
              </a>
            </div>
            
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row justify-center items-center space-y-2 sm:space-y-0 sm:space-x-8 text-sm">
                <p>© SNACK BERGUES 2025. Tous droits réservés.</p>
                <p>13 Rue Anglaise, 59380 Bergues</p>
                <a 
                  href="tel:+33767901741" 
                  className="text-primary font-semibold hover:underline transition-smooth"
                >
                  📞 07 67 90 17 41
                </a>
              </div>
            </div>

            <div className="pt-6 border-t border-border/20">
              <p className="text-sm text-muted-foreground">
                🍟 La vraie frite belge vous attend à Bergues ! 
                <span className="text-primary font-semibold"> Tradition Ch'ti • Double cuisson authentique</span>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;