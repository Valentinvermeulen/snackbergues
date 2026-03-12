export const PartnersSection = () => {
  const partners = [
    {
      name: "Confiance Déménagement",
      logo: "/confiance-demenagement-logo.png",
      url: "https://confiancedemenagement.fr",
    },
    // Tu pourras ajouter d'autres partenaires ici
  ];

  return (
    <section id="partenaires" className="py-20 bg-gradient-to-b from-background via-muted/30 to-background">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Partenaires
            </div>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-foreground">
              Nos partenaires de confiance
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted-foreground">
              Des entreprises locales qui partagent notre exigence de qualité et de service.
            </p>
          </div>

          <div className="relative">
            <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent pointer-events-none" />

            <div className="overflow-x-auto">
              <div className="min-w-max rounded-3xl bg-background/80 backdrop-blur-xl border border-border/40 shadow-elegant px-8 sm:px-10 py-4 sm:py-5">
                <div className="flex items-center gap-10 sm:gap-14 md:gap-20">
                  {partners.map((partner) => (
                    <button
                      key={partner.name}
                      type="button"
                      onClick={() => window.open(partner.url, "_blank")}
                      className="shrink-0 transition-smooth hover:scale-105 focus-visible:outline-none"
                      aria-label={partner.name}
                    >
                      <img
                        src={partner.logo}
                        alt={partner.name}
                        className="h-14 sm:h-16 md:h-20 w-auto object-contain filter grayscale hover:grayscale-0 opacity-80 hover:opacity-100 transition-smooth"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};