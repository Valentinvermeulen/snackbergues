import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { FaFacebook, FaInstagram, FaSnapchat } from "react-icons/fa";
import { Button } from "@/components/ui/button";

interface MobileMenuProps {
  onNavigate: (sectionId: string) => void;
  isOnLightBackground?: boolean;
}

export const MobileMenu = ({ onNavigate, isOnLightBackground }: MobileMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavigate = (sectionId: string) => {
    onNavigate(sectionId);
    setIsOpen(false);
  };

  return (
    <div className="md:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={
          isOnLightBackground
            ? "p-2 rounded-full transition-smooth text-primary border border-primary/40 bg-white hover:bg-primary/5 active:bg-primary/10 shadow-sm"
            : "p-2 rounded-full transition-smooth text-white border border-white/40 bg-black/30 hover:bg-black/50 active:bg-black/60 shadow-sm"
        }
        aria-label="Menu"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-black/80 backdrop-blur-md border-t border-white/10 shadow-xl">
          <div className="container mx-auto px-6 py-4 space-y-2">
            <button 
              onClick={() => handleNavigate('accueil')} 
              className="block w-full text-left text-white hover:text-golden py-3 px-4 rounded-lg hover:bg-white/10 transition-smooth"
            >
              Accueil
            </button>
            <button
              onClick={() => {
                setIsOpen(false);
                window.location.href = "/notre-concept";
              }}
              className="block w-full text-left text-white hover:text-golden py-3 px-4 rounded-lg hover:bg-white/10 transition-smooth"
            >
              Notre concept
            </button>
            <button 
              onClick={() => handleNavigate('menu')} 
              className="block w-full text-left text-white hover:text-golden py-3 px-4 rounded-lg hover:bg-white/10 transition-smooth"
            >
              Nos Menus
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
            <div className="pt-3 border-t border-white/15 space-y-3">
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
              <div className="flex items-center justify-center space-x-5 text-golden pt-1">
                <a
                  href="https://facebook.com/snackbergues"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="hover:text-primary/80 transition-smooth"
                >
                  <FaFacebook className="w-6 h-6" />
                </a>
                <a
                  href="https://instagram.com/snackbergues"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="hover:text-primary/80 transition-smooth"
                >
                  <FaInstagram className="w-6 h-6" />
                </a>
                <a
                  href="https://snapchat.com/add/snackbergues"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Snapchat"
                  className="hover:text-primary/80 transition-smooth"
                >
                  <FaSnapchat className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};