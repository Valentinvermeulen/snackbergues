import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MobileMenuProps {
  onNavigate: (sectionId: string) => void;
}

export const MobileMenu = ({ onNavigate }: MobileMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavigate = (sectionId: string) => {
    onNavigate(sectionId);
    setIsOpen(false);
  };

  return (
    <div className="md:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-gray-800 p-2 hover:bg-gray-100 rounded-lg transition-smooth"
        aria-label="Menu"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-black/95 backdrop-blur-md border-t border-border/20">
          <div className="container mx-auto px-6 py-4 space-y-2">
            <button 
              onClick={() => handleNavigate('accueil')} 
              className="block w-full text-left text-white hover:text-golden py-3 px-4 rounded-lg hover:bg-white/10 transition-smooth"
            >
              Accueil
            </button>
            <button 
              onClick={() => handleNavigate('menu')} 
              className="block w-full text-left text-white hover:text-golden py-3 px-4 rounded-lg hover:bg-white/10 transition-smooth"
            >
              Menu
            </button>
            <button 
              onClick={() => handleNavigate('tacos-specialite')} 
              className="block w-full text-left text-white hover:text-golden py-3 px-4 rounded-lg hover:bg-white/10 transition-smooth"
            >
              Nos Tacos
            </button>
            <button 
              onClick={() => handleNavigate('frites')} 
              className="block w-full text-left text-white hover:text-golden py-3 px-4 rounded-lg hover:bg-white/10 transition-smooth"
            >
              Nos Frites
            </button>
            <button 
              onClick={() => handleNavigate('partenaires')} 
              className="block w-full text-left text-white hover:text-golden py-3 px-4 rounded-lg hover:bg-white/10 transition-smooth"
            >
              Nos Partenaires
            </button>
            <button 
              onClick={() => handleNavigate('contact')} 
              className="block w-full text-left text-white hover:text-golden py-3 px-4 rounded-lg hover:bg-white/10 transition-smooth"
            >
              Contact
            </button>
            <div className="pt-2 border-t border-border/20">
              <Button 
                variant="cta" 
                className="w-full"
                asChild
              >
                <a href="tel:+33952915571" className="flex items-center justify-center">
                  <Phone className="w-4 h-4 mr-2" />
                  Appelez : 09 52 91 55 71
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};