import { MapPin, Navigation } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const MapSection = () => {
  const address = "13 Rue Anglaise, 59380 Bergues";
  const googleMapsUrl = `https://www.google.com/maps/place/${encodeURIComponent(address)}`;
  const wazeUrl = `https://waze.com/ul?q=${encodeURIComponent(address)}`;

  return (
    <Card className="p-6 bg-white/10 backdrop-blur-sm border-white/20 text-white">
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-golden/20 rounded-full flex items-center justify-center mx-auto">
          <MapPin className="w-8 h-8 text-golden" />
        </div>
        
        <div>
          <h3 className="font-bold text-xl mb-2">Nous trouver</h3>
          <p className="text-white/90 text-lg leading-relaxed">
            {address}
          </p>
          <p className="text-golden font-semibold mt-2">
            Au cœur de Bergues, à 2 min du centre historique
          </p>
        </div>

        <div className="space-y-3 pt-4">
          <Button 
            variant="cta" 
            size="sm" 
            className="w-full"
            onClick={() => window.open(googleMapsUrl, '_blank')}
          >
            <Navigation className="w-4 h-4 mr-2" />
            Ouvrir dans Google Maps
          </Button>
          
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full border-white/30 text-white hover:bg-white/10"
            onClick={() => window.open(wazeUrl, '_blank')}
          >
            <Navigation className="w-4 h-4 mr-2" />
            Ouvrir dans Waze
          </Button>
        </div>

        {/* Carte simple intégrée */}
        <div className="mt-6 overflow-hidden rounded-lg">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2531.2!2d2.43!3d50.97!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47dcb7c8c8c8c8c8%3A0x8c8c8c8c8c8c8c8c!2s13%20Rue%20Anglaise%2C%2059380%20Bergues!5e0!3m2!1sfr!2sfr!4v1234567890"
            width="100%"
            height="200"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="rounded-lg"
          />
        </div>
      </div>
    </Card>
  );
};