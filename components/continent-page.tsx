import Image from "next/image";
import { DestinationCard } from "@/components/destination-card";
import type { Destination } from "@/lib/destinations";

interface ContinentPageProps {
  name: string;
  description: string;
  heroImage: string;
  destinations: Destination[];
}

export function ContinentPage({ name, description, heroImage, destinations }: ContinentPageProps) {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <Image
          src={heroImage}
          alt={name}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
        <div className="relative z-10 text-center px-4">
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 text-balance">
            {name}
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto text-pretty">
            {description}
          </p>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[hsl(var(--foreground))] mb-4">
              Destinos em {name}
            </h2>
            <p className="text-[hsl(var(--muted-foreground))] text-lg">
              {destinations.length} {destinations.length === 1 ? "destino disponível" : "destinos disponíveis"} para você explorar
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {destinations.map((destination) => (
              <DestinationCard key={destination.slug} destination={destination} />
            ))}
          </div>

          {destinations.length === 0 && (
            <div className="text-center py-16">
              <p className="text-[hsl(var(--muted-foreground))] text-lg">
                Em breve novos destinos serão adicionados.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
