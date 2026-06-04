import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedDestinations, continents } from "@/lib/destinations";

export function HeroSection() {
  return (
    <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <Image
        src="https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1920&auto=format&fit=crop"
        alt="Paisagem de viagem"
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 text-balance">
          O Mundo Que Vi
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-10 leading-relaxed text-pretty max-w-2xl mx-auto">
          Destinos, experiências, dicas e roteiros pelo Brasil e pelo mundo.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="#destinos"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[hsl(var(--primary))] text-white rounded-full font-medium hover:bg-[hsl(var(--primary))]/90 transition-colors"
          >
            Explorar Destinos
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href="/contato"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white border border-white/30 rounded-full font-medium hover:bg-white/20 transition-colors"
          >
            Entre em Contato
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-white/70 rounded-full" />
        </div>
      </div>
    </section>
  );
}

export function FeaturedDestinations() {
  const featured = getFeaturedDestinations();

  return (
    <section id="destinos" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[hsl(var(--primary))] font-medium text-sm uppercase tracking-wider">
            Destinos em Destaque
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[hsl(var(--foreground))] mt-3 mb-4 text-balance">
            Inspire-se para sua próxima viagem
          </h2>
          <p className="text-[hsl(var(--muted-foreground))] text-lg max-w-2xl mx-auto">
            Selecionamos os melhores destinos de cada continente para você descobrir
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((destination, index) => (
            <Link
              key={destination.slug}
              href={`/destino/${destination.slug}`}
              className={`group relative overflow-hidden rounded-2xl ${
                index === 0 ? "md:col-span-2 md:row-span-2 h-[500px]" : "h-[240px]"
              }`}
            >
              <Image
                src={destination.image}
                alt={destination.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes={index === 0 ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="text-white/70 text-sm font-medium">
                  {destination.continent}
                </span>
                <h3 className={`font-serif text-white font-bold ${index === 0 ? "text-3xl md:text-4xl" : "text-2xl"}`}>
                  {destination.name}
                </h3>
                <p className="text-white/80 mt-2 line-clamp-2 text-sm">
                  {destination.shortDescription}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContinentsSection() {
  const continentImages: Record<string, string> = {
    brasil: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=800&auto=format&fit=crop",
    "america-do-sul": "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800&auto=format&fit=crop",
    europa: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800&auto=format&fit=crop",
    africa: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&auto=format&fit=crop",
    asia: "https://images.unsplash.com/photo-1480796927426-f609979314bd?w=800&auto=format&fit=crop",
  };

  return (
    <section className="py-20 bg-[hsl(var(--secondary))]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[hsl(var(--primary))] font-medium text-sm uppercase tracking-wider">
            Explore por Região
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[hsl(var(--foreground))] mt-3 mb-4 text-balance">
            Escolha seu próximo destino
          </h2>
          <p className="text-[hsl(var(--muted-foreground))] text-lg max-w-2xl mx-auto">
            Do Brasil ao mundo, encontre o destino perfeito para sua viagem
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {continents.map((continent) => (
            <Link
              key={continent.slug}
              href={`/${continent.slug}`}
              className="group relative h-72 rounded-2xl overflow-hidden"
            >
              <Image
                src={continentImages[continent.slug]}
                alt={continent.name}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10 group-hover:from-[hsl(var(--primary))]/80 transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="font-serif text-xl font-bold text-white mb-1">
                  {continent.name}
                </h3>
                <p className="text-white/70 text-sm line-clamp-2">
                  {continent.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="relative h-[500px] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&auto=format&fit=crop"
                alt="Viajante explorando"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 rounded-2xl overflow-hidden border-4 border-[hsl(var(--background))] shadow-lg hidden md:block">
              <Image
                src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?w=400&auto=format&fit=crop"
                alt="Destino de viagem"
                fill
                className="object-cover"
                sizes="192px"
              />
            </div>
          </div>

          <div>
            <span className="text-[hsl(var(--primary))] font-medium text-sm uppercase tracking-wider">
              Sobre Nós
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[hsl(var(--foreground))] mt-3 mb-6 text-balance">
              Compartilhando o amor por viajar
            </h2>
            <p className="text-[hsl(var(--muted-foreground))] text-lg leading-relaxed mb-6">
              O Mundo Que Vi nasceu da paixão por descobrir novos lugares, culturas e experiências. 
              Nosso objetivo é inspirar você a explorar o mundo, oferecendo dicas práticas, 
              roteiros detalhados e histórias de viagem autênticas.
            </p>
            <p className="text-[hsl(var(--muted-foreground))] text-lg leading-relaxed mb-8">
              Seja você um viajante experiente ou alguém planejando sua primeira aventura, 
              estamos aqui para ajudar a tornar sua viagem inesquecível.
            </p>
            <Link
              href="/contato"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[hsl(var(--primary))] text-white rounded-full font-medium hover:bg-[hsl(var(--primary))]/90 transition-colors"
            >
              Entre em Contato
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
