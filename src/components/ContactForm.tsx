import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";

export const ContactForm = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resultMessage, setResultMessage] = useState<string | null>(null);
  const [resultType, setResultType] = useState<"success" | "error" | null>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;

    if (!accessKey) {
      setResultType("error");
      setResultMessage(
        "Erreur de configuration : aucun service d'envoi n'est configuré. Contactez l'administrateur du site."
      );
      return;
    }

    setIsSubmitting(true);
    setResultMessage(null);
    setResultType(null);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          from_name: name,
          subject: "Nouvelle demande depuis le site SNACK BERGUES",
          email: email || "no-reply@snackbergues.fr",
          phone,
          message,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setResultType("success");
        setResultMessage("Merci, votre message a bien été envoyé. Nous vous répondrons au plus vite.");
        setName("");
        setPhone("");
        setEmail("");
        setMessage("");
      } else {
        setResultType("error");
        setResultMessage(
          "Une erreur est survenue lors de l'envoi du message. Merci de réessayer ou de nous appeler."
        );
      }
    } catch {
      setResultType("error");
      setResultMessage(
        "Impossible d'envoyer le message pour le moment. Merci de réessayer ou de nous appeler."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="p-6 sm:p-8 shadow-elegant">
      <form className="space-y-4 sm:space-y-6" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="name" className="text-sm font-semibold">Nom *</Label>
            <Input 
              id="name" 
              name="name"
              placeholder="Votre nom"
              className="mt-1"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="phone" className="text-sm font-semibold">Téléphone *</Label>
            <Input 
              id="phone" 
              type="tel"
              name="phone"
              placeholder="06 XX XX XX XX"
              className="mt-1"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
        </div>
        
        <div>
          <Label htmlFor="email" className="text-sm font-semibold">Email</Label>
          <Input 
            id="email" 
            type="email"
            name="email"
            placeholder="votre.email@exemple.fr"
            className="mt-1"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        
        <div>
          <Label htmlFor="message" className="text-sm font-semibold">Votre commande ou message *</Label>
          <Textarea 
            id="message"
            name="message"
            placeholder="Décrivez votre commande ou laissez-nous un message..."
            className="mt-1 min-h-[100px]"
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>
        
        <div className="space-y-3">
          <Button 
            type="submit" 
            variant="cta" 
            size="lg" 
            className="w-full"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Envoi en cours..." : "Envoyer ma commande"}
          </Button>
          {resultMessage && (
            <p
              className={`text-center text-sm ${
                resultType === "success" ? "text-emerald-400" : "text-red-400"
              }`}
            >
              {resultMessage}
            </p>
          )}
          <p className="text-center text-sm text-muted-foreground">
            Ou appelez directement : <a href="tel:+33952915571" className="text-primary font-semibold hover:underline">09 52 91 55 71</a>
          </p>
        </div>
      </form>
    </Card>
  );
};