import { useEffect } from "react";
import { Star } from "lucide-react";
import { Card } from "@/components/ui/card";

export const GoogleReviews = () => {
  useEffect(() => {
    // Charger le script Elfsight une seule fois
    if (!document.querySelector('script[src="https://elfsightcdn.com/platform.js"]')) {
      const script = document.createElement("script");
      script.src = "https://elfsightcdn.com/platform.js";
      script.async = true;
      document.body.appendChild(script);
    }

    // Masquer le lien de branding Elfsight une fois le widget chargé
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

    // Essai immédiat puis avec un délai pour laisser le temps au widget de se charger
    hideBranding();
    const timeoutId = window.setTimeout(hideBranding, 2000);

    // Observer les changements pour supprimer le lien s'il apparaît plus tard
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
    <div className="w-full max-w-lg mx-auto">
      <div className="text-center mb-4">
        <div className="flex items-center justify-center space-x-1 mb-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-golden text-golden" />
          ))}
        </div>
        <p className="text-white/90 font-semibold text-lg">Avis Google</p>
        <p className="text-white/70 text-sm">
          Consultez directement les avis vérifiés de nos clients.
        </p>
      </div>

      <Card className="p-6 bg-white/10 backdrop-blur-sm border-white/20 text-white min-h-[160px] relative">
        <div className="relative w-full">
          <div
            className="elfsight-app-c6b335e3-fa51-499e-9d03-e3522a7dc063"
            data-elfsight-app-lazy
          />
        </div>
      </Card>
    </div>
  );
};