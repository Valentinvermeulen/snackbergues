import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ContactForm } from "@/components/ContactForm";
import { Phone, MapPin, Clock, Star, Facebook, Instagram, MessageCircle } from "lucide-react";
import heroImage from "@/assets/hero-frites-belges.jpg";
import tacosImage from "@/assets/tacos.jpg";
import burgerImage from "@/assets/burger.jpg";
import kebabImage from "@/assets/kebab.jpg";

const Index = () => {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ 
      behavior: 'smooth' 
    });
  };

  const menuData = {
    principal: [
      {
        name: "Tacos Maison",
        description: "Tortilla grillée garnie de viande, crudités fraîches, fromage fondu et nos sauces maison",
        price: "8,50€",
        image: tacosImage
      },
      {
        name: "Burger Ch'ti",
        description: "Pain artisanal, steak haché 100% pur bœuf, cheddar, crudités et sauce spéciale",
        price: "9,00€",
        image: burgerImage
      },
      {
        name: "Kebab Bergues",
        description: "Viande d'agneau marinée, pain pita frais, crudités et sauce blanche ou harissa",
        price: "7,50€",
        image: kebabImage
      },
      {
        name: "Sandwich Jambon-Beurre",
        description: "Pain de campagne, jambon blanc de qualité, beurre doux des Flandres",
        price: "4,50€"
      }
    ],
    accompagnements: [
      {
        name: "Frites Belges Maison",
        description: "Nos fameuses frites à double cuisson, origine Belgique, croustillantes à l'extérieur et fondantes à l'intérieur",
        price: "3,50€"
      },
      {
        name: "Salade Kebab",
        description: "Salade fraîche, tomates, concombres, oignons rouges et vinaigrette maison",
        price: "4,00€"
      },
      {
        name: "Kap Saloon",
        description: "Mix de légumes frais et sauce cocktail, parfait accompagnement ch'ti",
        price: "3,00€"
      }
    ],
    extras: [
      {
        name: "Mini Burger Enfant",
        description: "Petit burger adapté aux enfants avec frites et boisson",
        price: "6,50€"
      },
      {
        name: "Bonbons pour les p'tits",
        description: "Sélection de bonbons du Nord pour faire plaisir aux enfants",
        price: "1,50€"
      },
      {
        name: "Desserts du jour",
        description: "Tiramisu, mousse au chocolat ou tarte du jour",
        price: "3,50€"
      },
      {
        name: "Boissons",
        description: "Coca, Fanta, Sprite, Eau, Café, Thé",
        price: "2,50€"
      }
    ]
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header Navigation */}
      <header className="fixed top-0 w-full bg-background/95 backdrop-blur-md border-b border-border z-50 shadow-card">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <h1 className="text-2xl font-bold text-primary">SNACK BERGUES</h1>
              <span className="text-muted-foreground">•</span>
              <span className="text-sm text-muted-foreground font-medium">Frites Belges</span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <button onClick={() => scrollToSection('accueil')} className="text-foreground hover:text-primary transition-smooth">Accueil</button>
              <button onClick={() => scrollToSection('menu')} className="text-foreground hover:text-primary transition-smooth">Menu</button>
              <button onClick={() => scrollToSection('frites')} className="text-foreground hover:text-primary transition-smooth">Nos Frites</button>
              <button onClick={() => scrollToSection('contact')} className="text-foreground hover:text-primary transition-smooth">Contact</button>
              <Button variant="cta" size="sm">
                <Phone className="w-4 h-4 mr-2" />
                Commander
              </Button>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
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
                <p className="text-xl md:text-2xl opacity-90">
                  Venez goûter la vraie frite belge à Bergues !
                </p>
                <p className="text-lg opacity-80 max-w-lg">
                  Dans notre snack convivial, découvrez nos spécialités : frites belges à double cuisson, tacos savoureux, burgers généreux et kebabs authentiques. Une ambiance ch'ti et des saveurs qui raviront toute la famille !
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="hero" size="xl" onClick={() => scrollToSection('menu')}>
                  Découvrir le menu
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
                <span className="text-white/90 font-medium">Apprécié par nos premiers clients</span>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-golden/20 rounded-3xl blur-2xl" />
              <img 
                src={heroImage} 
                alt="Frites belges dorées SNACK BERGUES" 
                className="relative w-full rounded-2xl shadow-2xl transform rotate-2 hover:rotate-0 transition-bounce"
              />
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
                  <Star className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">Qualité Authentique</h3>
                <p className="text-muted-foreground">Frites belges, viandes sélectionnées et produits frais du terroir</p>
              </Card>
              
              <Card className="p-6 text-center shadow-card hover:shadow-elegant transition-smooth">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">Service Rapide</h3>
                <p className="text-muted-foreground">Commandes préparées rapidement sans compromis sur la qualité</p>
              </Card>
              
              <Card className="p-6 text-center shadow-card hover:shadow-elegant transition-smooth">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">Cœur de Bergues</h3>
                <p className="text-muted-foreground">Idéalement situé rue Anglaise, à deux pas du centre historique</p>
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
            {/* Plats Principaux */}
            <div className="menu-category">
              <h3 className="text-3xl font-bold text-foreground mb-8 text-center">Plats Principaux</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {menuData.principal.map((item, index) => (
                  <div key={index} className="food-card p-6 group">
                    {item.image && (
                      <div className="mb-4 overflow-hidden rounded-xl">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-full h-48 object-cover transition-smooth group-hover:scale-110"
                        />
                      </div>
                    )}
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-xl text-foreground">{item.name}</h4>
                      <span className="font-bold text-xl text-primary ml-4">{item.price}</span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{item.description}</p>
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
                  src={heroImage} 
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
                        <a href="tel:+33328123456" className="text-xl font-bold text-primary hover:underline">
                          03 28 12 34 56
                        </a>
                        <p className="text-muted-foreground text-sm">Commandes par téléphone</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <Clock className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-foreground">Horaires d'ouverture</p>
                        <div className="text-muted-foreground space-y-1">
                          <p>Lundi - Dimanche : 11h30 - 14h30</p>
                          <p>Soir : 18h00 - 22h00</p>
                          <p className="text-sm text-primary">Ouvert tous les jours</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 space-y-4">
                    <Button variant="cta" size="lg" className="w-full">
                      <Phone className="w-5 h-5 mr-2" />
                      Appeler pour commander
                    </Button>
                    <Button variant="outline" size="lg" className="w-full">
                      WhatsApp : 06 12 34 56 78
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