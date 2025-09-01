import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, ExternalLink } from "lucide-react";

export const PartnersSection = () => {
  return (
    <section id="partenaires" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <i className="fas fa-handshake text-primary text-xl"></i>
              </div>
              <h2 className="text-4xl font-bold text-foreground">Nos Partenaires de Confiance</h2>
            </div>
            <p className="text-xl text-muted-foreground">Des partenaires qui nous accompagnent dans notre réussite</p>
          </div>

          <Card className="p-8 shadow-elegant hover:shadow-glow transition-smooth">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
              {/* Logo */}
              <div className="text-center lg:text-left">
                <div className="w-48 h-24 mx-auto lg:mx-0 bg-white rounded-lg p-4 shadow-card flex items-center justify-center border border-border/20">
                  <img 
                    src="/confiance-demenagement-logo.png" 
                    alt="Logo Confiance Déménagement - entreprise de déménagement à Dunkerque"
                    className="max-w-full max-h-full object-contain"
                    onError={(e) => {
                      const target = e.currentTarget as HTMLImageElement;
                      target.style.display = 'none';
                      const fallback = target.nextElementSibling as HTMLElement;
                      if (fallback) fallback.style.display = 'block';
                    }}
                  />
                  <div className="text-center hidden">
                    <div className="text-xl font-bold text-blue-600 tracking-tight">CONFIANCE</div>
                    <div className="text-sm font-medium text-red-500 tracking-wide">DÉMÉNAGEMENT</div>
                  </div>
                </div>
              </div>
              
              {/* Informations principales */}
              <div className="lg:col-span-2 space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">Confiance Déménagement</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Confiance Déménagement est une entreprise de déménagement basée à Dunkerque, intervenant à l'échelle 
                    locale, nationale et internationale. Elle accompagne particuliers et professionnels (SNCF, maisons de 
                    retraite, entreprises) dans leurs projets de déménagement.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2">
                    <i className="fas fa-map-marker-alt text-primary"></i>
                    <span className="text-sm text-muted-foreground">21 rue Jean Jaurès, 59140 Dunkerque</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <i className="fas fa-phone text-primary"></i>
                    <a 
                      href="tel:+33361170446" 
                      className="text-sm text-primary hover:text-primary/80 transition-smooth font-medium"
                    >
                      03 61 17 04 46
                    </a>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => window.open('https://confiancedemenagement.fr', '_blank')}
                  >
                    <i className="fas fa-external-link-alt mr-2"></i>
                    Visiter leur site
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => window.open('tel:+33361170446', '_self')}
                  >
                    <i className="fas fa-phone mr-2"></i>
                    Appeler maintenant
                  </Button>
                </div>
              </div>
            </div>

            {/* Services détaillés */}
            <div className="mt-8 pt-8 border-t border-border">
              <h4 className="text-lg font-bold text-foreground mb-4">Services proposés :</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Déménagement de particuliers et d'entreprises</li>
                  <li>• Emballage et déballage professionnel</li>
                  <li>• Montage et démontage de meubles</li>
                </ul>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Monte-meubles spécialisé</li>
                  <li>• Déménagement de pianos et billards</li>
                  <li>• Transport d'objets lourds</li>
                </ul>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Longue distance (France, Belgique, Espagne, Italie…)</li>
                  <li>• Déménagement en urgence</li>
                  <li>• Services personnalisés</li>
                </ul>
              </div>
            </div>

            {/* Témoignage */}
            <div className="mt-8 pt-8 border-t border-border">
              <div className="bg-primary/5 rounded-lg p-6">
                <h4 className="text-lg font-bold text-foreground mb-3">Notre expérience avec Confiance Déménagement</h4>
                <p className="text-muted-foreground italic leading-relaxed">
                  "Nous avons collaboré avec eux lors du lancement de notre snack pour le transport de nos machines, 
                  équipements de cuisine et éléments de décoration. Une belle expérience qui mérite d'être partagée. 
                  Leur devise 'Un pour tous et tous pour un' reflète parfaitement leurs valeurs : confiance, rapidité, 
                  flexibilité et gestion des urgences avec un véritable amour du métier."
                </p>
                <div className="mt-4 text-right">
                  <span className="text-sm font-medium text-primary">— L'équipe SNACK BERGUES</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};