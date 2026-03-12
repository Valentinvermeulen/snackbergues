import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Phone, MapPin, Clock, ExternalLink } from "lucide-react";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import logoSnackBergues from "@/assets/logo-snack-bergues-transparent.png";

const Links = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-muted/40 to-background flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-xl space-y-8">
        {/* En-tête */}
        <Card className="p-6 sm:p-8 text-center bg-card/95 border border-border/40 shadow-elegant">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-golden/80 shadow-glow bg-secondary flex items-center justify-center">
              <img
                src={logoSnackBergues}
                alt="Logo Snack Bergues"
                className="w-full h-full object-contain bg-white"
              />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                SNACK BERGUES
              </h1>
              <p className="mt-1 text-sm sm:text-base text-muted-foreground">
                Friterie & snack à Bergues · Frites belges, burgers, tacos, kebabs & menus enfants.
              </p>
            </div>
          </div>
        </Card>

        {/* Liens principaux */}
        <Card className="p-4 sm:p-6 bg-card/95 border border-border/40 shadow-card space-y-3">
          <p className="text-xs uppercase tracking-[0.2em] text-white/60 mb-1">
            Commander & découvrir
          </p>

          <Button
            asChild
            variant="hero"
            size="lg"
            className="w-full justify-between"
          >
            <a
              href="https://www.ubereats.com/fr/store/snack-bergues/dDGLLnTWWXiYAHe12gd-Zw?diningMode=DELIVERY&pl=JTdCJTIyYWRkcmVzcyUyMiUzQSUyMjIxJTIwUnVlJTIwSmVhbiUyMEphdXIlQzMlQThzJTIyJTJDJTIycmVmZXJlbmNlJTIyJTNBJTIyQ2hJSkpXbW1FR1dNM0VjUmhYRFVMdGVJNlVNJTIyJTJDJTIycmVmZXJlbmNlVHlwZSUyMiUzQSUyMmdvb2dsZV9wbGFjZXMlMjIlMkMlMjJsYXRpdHVkZSUyMiUzQTUxLjAzODQ0NTMlMkMlMjJsb25naXR1ZGUlMjIlM0EyLjM3NzM5NjMlN0Q%3D"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Commander sur Uber Eats</span>
              <ExternalLink className="w-4 h-4 ml-2" />
            </a>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="w-full justify-between border-border hover:bg-muted/60 text-foreground hover:text-foreground"
          >
            <a href="/">
              <span>Voir le site complet</span>
              <ExternalLink className="w-4 h-4 ml-2" />
            </a>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="w-full justify-between border-border hover:bg-muted/60 text-foreground hover:text-foreground"
          >
            <a
              href="/MENUSNACKBERGUES.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Voir le menu en PDF</span>
              <ExternalLink className="w-4 h-4 ml-2" />
            </a>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="w-full justify-between border-border hover:bg-muted/60 text-foreground hover:text-foreground"
          >
            <a
              href="https://www.trustindex.io/reviews/snack-bergues.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Lire nos avis</span>
              <ExternalLink className="w-4 h-4 ml-2" />
            </a>
          </Button>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full justify-center gap-2 border-border hover:bg-muted/60 text-foreground hover:text-foreground"
            >
              <a
                href="https://www.facebook.com/profile.php?id=61577013103103&rdid=y3EyigWnCfhyWpFX&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1AxgavNBrQ#"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebook className="w-5 h-5" />
                Facebook
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full justify-center gap-2 border-border hover:bg-muted/60 text-foreground hover:text-foreground"
            >
              <a
                href="https://www.instagram.com/snack.bergues/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram className="w-5 h-5" />
                Instagram
              </a>
            </Button>
          </div>
        </Card>

        {/* Bloc infos pratiques */}
        <Card className="p-5 sm:p-6 bg-card/95 border border-border/40 shadow-card space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-foreground">
            Infos pratiques
          </h2>
          <div className="space-y-3 text-sm sm:text-base text-muted-foreground">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-foreground">Adresse</p>
                <p>13 Rue Anglaise</p>
                <p>59380 Bergues</p>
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

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-primary mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-foreground">Téléphone</p>
                <p className="text-primary font-bold">09 52 91 55 71</p>
                <p className="text-xs sm:text-sm">Commandes par téléphone</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-primary mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-foreground">Horaires d&apos;ouverture</p>
                <p>Lundi à samedi : 11h - 14h et 18h - 22h</p>
                <p>Dimanche : 18h - 22h uniquement</p>
                <p className="text-xs sm:text-sm text-primary">Fermé dimanche midi</p>
              </div>
            </div>
          </div>

          <Button
            asChild
            variant="cta"
            size="lg"
            className="w-full mt-2"
          >
            <a href="tel:+33952915571" className="flex items-center justify-center gap-2">
              <Phone className="w-5 h-5" />
              Appeler : 09 52 91 55 71
            </a>
          </Button>
        </Card>
      </div>
    </div>
  );
};

export default Links;

