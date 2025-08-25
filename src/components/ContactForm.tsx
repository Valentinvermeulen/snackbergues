import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";

export const ContactForm = () => {
  return (
    <Card className="p-8 shadow-elegant">
      <form className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="name" className="text-sm font-semibold">Nom *</Label>
            <Input 
              id="name" 
              placeholder="Votre nom"
              className="mt-1"
              required
            />
          </div>
          <div>
            <Label htmlFor="phone" className="text-sm font-semibold">Téléphone *</Label>
            <Input 
              id="phone" 
              type="tel"
              placeholder="06 XX XX XX XX"
              className="mt-1"
              required
            />
          </div>
        </div>
        
        <div>
          <Label htmlFor="email" className="text-sm font-semibold">Email</Label>
          <Input 
            id="email" 
            type="email"
            placeholder="votre.email@exemple.fr"
            className="mt-1"
          />
        </div>
        
        <div>
          <Label htmlFor="message" className="text-sm font-semibold">Votre commande ou message *</Label>
          <Textarea 
            id="message"
            placeholder="Décrivez votre commande ou laissez-nous un message..."
            className="mt-1 min-h-[100px]"
            required
          />
        </div>
        
        <Button 
          type="submit" 
          variant="cta" 
          size="lg" 
          className="w-full"
        >
          Envoyer ma commande
        </Button>
      </form>
    </Card>
  );
};