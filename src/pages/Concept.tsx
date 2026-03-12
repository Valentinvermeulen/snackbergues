import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { UtensilsCrossed, Heart, Smile, MapPin, Phone, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MobileMenu } from "@/components/MobileMenu";
import logoSnackBergues from "@/assets/logo-snack-bergues-transparent.png";
import { FaFacebook, FaInstagram, FaSnapchat } from "react-icons/fa";

const Concept = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isOnLightBackground, setIsOnLightBackground] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || window.pageYOffset;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }

      const progress = Math.min(
        Math.max((scrollTop / docHeight) * 100, 0),
        100
      );
      setScrollProgress(progress);

      setIsOnLightBackground(scrollTop > 120);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Widget avis Google (Elfsight) dans le pied de page
  useEffect(() => {
    if (!document.querySelector('script[src="https://elfsightcdn.com/platform.js"]')) {
      const script = document.createElement("script");
      script.src = "https://elfsightcdn.com/platform.js";
      script.async = true;
      document.body.appendChild(script);
    }

    // Masquer le lien de branding Elfsight spécifique au widget d'avis
    const hideBranding = () => {
      const links = document.querySelectorAll<HTMLAnchorElement>(
        'a[href*="elfsight.com/google-reviews-widget"]'
      );
      links.forEach((link) => {
        if (link.parentElement) {
          link.parentElement.removeChild(link);
        } else {
          link.remove();
        }
      });
    };

    hideBranding();
    const timeoutId = window.setTimeout(hideBranding, 2000);

    const observer = new MutationObserver(() => {
      hideBranding();
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, []);
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-muted/40 to-background">
      {/* Header : transparent sur mobile, blanc sur desktop */}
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
              <a
                href="/#accueil"
                className="text-gray-800 hover:text-primary transition-smooth font-medium lg:text-base md:text-sm"
              >
                Accueil
              </a>
              <a
                href="/#menu"
                className="text-gray-800 hover:text-primary transition-smooth font-medium lg:text-base md:text-sm"
              >
                Nos Menus
              </a>
              <a
                href="/#partenaires"
                className="text-gray-800 hover:text-primary transition-smooth font-medium lg:text-base md:text-sm"
              >
                Nos Partenaires
              </a>
              <a
                href="/#contact"
                className="text-gray-800 hover:text-primary transition-smooth font-medium lg:text-base md:text-sm"
              >
                Contact
              </a>
              <a
                href="/notre-concept"
                className="text-primary font-medium lg:text-base md:text-sm underline underline-offset-4 decoration-primary/50"
              >
                Notre concept
              </a>
              <div className="flex items-center space-x-3">
                <Button
                  variant="cta"
                  size="sm"
                  className="lg:text-base md:text-xs lg:px-4 md:px-2"
                  onClick={() => window.open("tel:+33952915571", "_self")}
                >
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
            <MobileMenu
              onNavigate={(sectionId: string) => {
                window.location.href = `/#${sectionId}`;
              }}
              isOnLightBackground={isOnLightBackground}
            />
          </div>
        </nav>
      </header>

      {/* Barre de progression verticale à droite */}
      <div className="pointer-events-none fixed right-2 z-[60] flex items-center top-24 bottom-24 md:top-28 md:bottom-8">
        <div className="w-1.5 rounded-full bg-black/25 overflow-hidden h-full">
          <div
            className="w-1.5 bg-gradient-to-b from-red-600 via-orange-500 to-golden"
            style={{ height: `${scrollProgress}%` }}
          />
        </div>
      </div>

      <main className="container mx-auto px-4 sm:px-6 pt-28 md:pt-32 pb-24 sm:pb-32 max-w-4xl space-y-12">
        {/* Titre de page */}
        <div className="text-center space-y-3">
          <p className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Notre concept
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-primary via-golden to-primary bg-clip-text text-transparent">
            La Friterie Snack Bergues
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            Une friterie de cœur où l&apos;on vient pour les frites belges, on revient pour
            l&apos;accueil, et on reste pour l&apos;ambiance chaleureuse du Nord à Bergues.
          </p>
        </div>

        {/* Bloc d'introduction plus visuel */}
        <Card className="p-6 sm:p-8 shadow-elegant bg-card/95 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-[minmax(0,2fr)_minmax(0,1.6fr)] gap-6 items-start">
            {/* Colonne texte principal */}
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <UtensilsCrossed className="w-5 h-5 text-primary" />
              </div>
              <div className="space-y-3">
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  Bienvenue dans l&apos;expérience Friterie Snack Bergues
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  Ici, la star, c&apos;est la{" "}
                  <span className="font-semibold text-primary">
                    vraie frite belge, croustillante et dorée
                  </span>{" "}
                  servie avec des burgers, tacos et kebabs généreux.
                </p>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  Une cuisine de friterie simple, efficace et ultra gourmande,
                  préparée à la commande pour garder le croquant et le fondant
                  à chaque service.
                </p>
              </div>
            </div>

            {/* Colonne points forts visuels */}
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                Ce qui fait notre différence
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-3 rounded-2xl bg-background/80 border border-border/60 px-3 py-2.5">
                  <Heart className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-foreground">Frites belges à la commande</p>
                    <p className="text-[11px] text-muted-foreground">
                      Dorées à l&apos;extérieur, fondantes à l&apos;intérieur, avec cuisson au choix.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl bg-background/80 border border-border/60 px-3 py-2.5">
                  <Smile className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-foreground">Ambiance conviviale</p>
                    <p className="text-[11px] text-muted-foreground">
                      On te tutoie, on rigole, on discute – comme à la maison, mais avec des grosses portions.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl bg-background/80 border border-border/60 px-3 py-2.5">
                  <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-foreground">Au cœur de Bergues</p>
                    <p className="text-[11px] text-muted-foreground">
                      Une friterie ancrée dans l&apos;esprit du Nord, à deux pas du décor de &quot;Bienvenue chez les Ch&apos;tis&quot;.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-dashed border-border pt-4">
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Clin d&apos;œil à{" "}
              <span className="font-semibold">Bienvenue chez les Ch&apos;tis</span> :
              notre friterie prolonge cette ambiance simple et chaleureuse, où l&apos;on
              vient autant pour bien manger que pour passer un bon moment à Bergues.
            </p>
          </div>
        </Card>

        {/* Les piliers de la Friterie Snack Bergues */}
        <section className="space-y-6">
          <div className="text-center space-y-2">
            <p className="inline-flex items-center rounded-full bg-background/80 border border-border/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
              Nos 3 piliers
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              Ce qui définit notre friterie
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
              Trois idées simples guident tout ce qu&apos;on fait : la qualité dans l&apos;assiette,
              la convivialité dans la salle et notre attachement à Bergues.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="p-4 bg-card/90 shadow-card flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-[11px] font-semibold text-primary">
                  01
                </span>
                <Heart className="w-4 h-4 text-primary" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-foreground">
                  Une friterie Snack de cœur
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Produits choisis avec soin, frites préparées à la commande et
                  recettes généreuses pour que chaque visite soit un vrai moment de plaisir.
                </p>
              </div>
            </Card>

            <Card className="p-4 bg-card/90 shadow-card flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-[11px] font-semibold text-primary">
                  02
                </span>
                <Smile className="w-4 h-4 text-primary" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-foreground">
                  Comme à la maison
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  On te tutoie, on rigole, on discute – et on mange bien, que tu
                  viennes en famille, entre amis ou en solo.
                </p>
              </div>
            </Card>

            <Card className="p-4 bg-card/90 shadow-card flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-[11px] font-semibold text-primary">
                  03
                </span>
                <MapPin className="w-4 h-4 text-primary" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-foreground">
                  100% Bergues
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Au cœur de Bergues, dans l&apos;ambiance du film, avec le vrai goût
                  du Nord, des portions qui tiennent au corps et un accent bien de chez nous.
                </p>
              </div>
            </Card>
          </div>
        </section>
      </main>

      {/* Footer identique à la home (avis Google inclus) */}
      <footer className="bg-secondary text-secondary-foreground py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-start gap-10 md:gap-12">
            {/* Bloc avis Google (Elfsight) pied de page */}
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
                  Restauration rapide de qualité • Spécialités Ch&apos;ti authentiques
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
                <div className="flex flex-col sm:flex-row justify中心 items-center space-y-2 sm:space-y-0 sm:space-x-8 text-sm">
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
                La vraie frite belge vous attend à Bergues !{" "}
                <span className="text-primary font-semibold">
                  Tradition Ch&apos;ti • Double cuisson authentique
                </span>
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
              onClick={() => window.open("tel:+33952915571", "_self")}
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
                  "https://www.trustindex.io/reviews/snack-bergues.vercel.app",
                  "_blank"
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
                  "https://maps.google.com/?q=13+Rue+Anglaise,+59380+Bergues",
                  "_blank"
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

export default Concept;


